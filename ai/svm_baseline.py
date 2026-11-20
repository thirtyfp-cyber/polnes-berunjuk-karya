"""
Pembanding SVM untuk klasifikasi fotografi / ilustrasi / poster.

Fitur : histogram warna HSV (3 x 16 bin) + tekstur GLCM (6 properti x 2 jarak) = 60 fitur.
Split : sama persis dengan CNN, dibaca dari split_hasil.csv.
Protokol (sama dengan CNN):
  - scaler dan SVM dilatih hanya pada train
  - hiperparameter (C, gamma) dipilih hanya dari validation (macro-F1)
  - test dievaluasi SEKALI di akhir
Waktu inferensi: rata-rata per gambar, dari membaca berkas sampai label keluar.

Pemakaian (disarankan di Colab, runtime yang sama dengan pengukuran CNN):
  !python svm_baseline.py --split /content/drive/MyDrive/polnes_ai/split_hasil.csv \
      --folder /content/drive/MyDrive/polnes_ai/dataset/siap \
      --keluar /content/drive/MyDrive/polnes_ai/hasil_final
"""
import argparse, json, os, random, time

import numpy as np
import pandas as pd
from PIL import Image
from skimage.feature import graycomatrix, graycoprops
from sklearn.metrics import classification_report, confusion_matrix, f1_score
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
import joblib

SEED, IMG = 42, 224
PROPS = ["contrast", "dissimilarity", "homogeneity", "energy", "correlation", "ASM"]
ANGLES = [0, np.pi / 4, np.pi / 2, 3 * np.pi / 4]


def fitur(path):
    """Satu gambar -> vektor 60 fitur."""
    im = Image.open(path).convert("RGB").resize((IMG, IMG))
    hsv = np.asarray(im.convert("HSV"))
    hist = [np.histogram(hsv[..., c], bins=16, range=(0, 256))[0] for c in range(3)]
    hist = np.concatenate(hist).astype("float64")
    hist /= hist.sum()

    g = np.asarray(im.convert("L").resize((128, 128)))
    g = (g // 8).astype("uint8")  # 32 level keabuan
    glcm = graycomatrix(g, distances=[1, 3], angles=ANGLES, levels=32, symmetric=True, normed=True)
    tekstur = np.concatenate([graycoprops(glcm, p).mean(axis=1) for p in PROPS])
    return np.concatenate([hist, tekstur])


def cpu_name():
    try:
        for baris in open("/proc/cpuinfo"):
            if baris.startswith("model name"):
                return baris.split(":", 1)[1].strip()
    except OSError:
        pass
    return "tidak diketahui"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--split", required=True)
    ap.add_argument("--folder", required=True)
    ap.add_argument("--keluar", required=True)
    a = ap.parse_args()
    random.seed(SEED); np.random.seed(SEED)
    os.makedirs(a.keluar, exist_ok=True)

    df = pd.read_csv(a.split)
    assert {"nama_file", "kelas", "split"} <= set(df.columns), "Kolom nama_file/kelas/split tidak ada"
    index = {}
    for root, _, files in os.walk(a.folder):
        for f in files:
            index[f] = os.path.join(root, f)
    hilang = [f for f in df.nama_file if f not in index]
    assert not hilang, f"{len(hilang)} berkas tidak ditemukan, contoh: {hilang[:5]}"
    df["path"] = df.nama_file.map(index)

    kelas = sorted(df.kelas.unique())  # urutan sama dengan CNN
    df["y"] = df.kelas.map({c: i for i, c in enumerate(kelas)})
    tr, va, te = (df[df.split == s].reset_index(drop=True) for s in ["train", "val", "test"])
    print("Jumlah split:", len(tr), len(va), len(te), "| kelas:", kelas)

    t0 = time.perf_counter()
    X = {n: np.stack([fitur(p) for p in d.path]) for n, d in [("train", tr), ("val", va), ("test", te)]}
    print(f"Ekstraksi fitur selesai ({time.perf_counter() - t0:.1f} dtk), dimensi {X['train'].shape[1]}")

    sc = StandardScaler().fit(X["train"])
    Xs = {n: sc.transform(v) for n, v in X.items()}

    # pilih C dan gamma dari validation saja
    grid, terbaik = [], None
    for C in [0.1, 1, 10, 100]:
        for gamma in ["scale", 0.01, 0.001]:
            m = SVC(C=C, gamma=gamma, kernel="rbf").fit(Xs["train"], tr.y)
            pv = m.predict(Xs["val"])
            acc = float((pv == va.y).mean())
            f1 = float(f1_score(va.y, pv, average="macro"))
            grid.append({"C": C, "gamma": str(gamma), "val_acc": acc, "val_macro_f1": f1})
            if terbaik is None or f1 > terbaik[0]:
                terbaik = (f1, acc, C, gamma)
    _, val_acc, C, gamma = terbaik
    print(f"Terpilih dari validation: C={C}, gamma={gamma}, val acc={val_acc:.4f}, val macro-F1={terbaik[0]:.4f}")
    model = SVC(C=C, gamma=gamma, kernel="rbf").fit(Xs["train"], tr.y)

    # evaluasi test (sekali)
    pred = model.predict(Xs["test"])
    true = te.y.values
    acc = float((pred == true).mean())
    mf1 = float(f1_score(true, pred, average="macro"))
    rep = classification_report(true, pred, target_names=kelas, digits=3, output_dict=True)
    cm = confusion_matrix(true, pred)
    print(f"\nAKURASI TEST SVM: {acc:.4f} ({int((pred == true).sum())}/{len(te)})  macro-F1: {mf1:.4f}\n")
    print(classification_report(true, pred, target_names=kelas, digits=3))
    print("Confusion matrix (baris = asli, kolom = prediksi):")
    print(pd.DataFrame(cm, kelas, kelas))

    # waktu inferensi: baca berkas -> fitur -> scaler -> prediksi, per gambar
    for p in te.path[:5]:  # pemanasan, tidak dihitung
        model.predict(sc.transform(fitur(p)[None, :]))
    waktu = []
    for p in te.path:
        s = time.perf_counter()
        model.predict(sc.transform(fitur(p)[None, :]))
        waktu.append((time.perf_counter() - s) * 1000)
    waktu = np.array(waktu)
    w = {"rata2_ms": float(waktu.mean()), "median_ms": float(np.median(waktu)),
         "p95_ms": float(np.percentile(waktu, 95)), "n_gambar": int(len(waktu)), "cpu": cpu_name()}
    print(f"\nWaktu inferensi SVM per gambar (CPU: {w['cpu']}): "
          f"rata-rata {w['rata2_ms']:.1f} ms, median {w['median_ms']:.1f} ms, p95 {w['p95_ms']:.1f} ms")

    # simpan semua hasil
    pd.DataFrame({"nama_file": te.nama_file, "grup": te.get("grup"),
                  "asli": [kelas[i] for i in true], "prediksi": [kelas[i] for i in pred],
                  "benar": pred == true}).to_csv(f"{a.keluar}/prediksi_test_svm.csv", index=False)
    json.dump({"seed": SEED, "kelas": kelas, "jumlah_split": {"train": len(tr), "val": len(va), "test": len(te)},
               "fitur": "histogram HSV 3x16 + GLCM 6 properti x 2 jarak (60 fitur)",
               "terpilih": {"C": C, "gamma": str(gamma), "val_acc": val_acc, "val_macro_f1": terbaik[0]},
               "grid_validasi": grid, "test_accuracy": acc, "test_macro_f1": mf1,
               "laporan_per_kelas": rep, "confusion_matrix": cm.tolist(), "waktu_inferensi": w},
              open(f"{a.keluar}/metrik_svm.json", "w"), indent=2)
    joblib.dump({"scaler": sc, "svm": model, "kelas": kelas}, f"{a.keluar}/svm_final.joblib")

    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    fig, ax = plt.subplots(figsize=(4.5, 4))
    ax.imshow(cm, cmap="Blues")
    ax.set_xticks(range(3)); ax.set_xticklabels(kelas); ax.set_yticks(range(3)); ax.set_yticklabels(kelas)
    ax.set_xlabel("Prediksi"); ax.set_ylabel("Asli")
    for i in range(3):
        for j in range(3):
            ax.text(j, i, cm[i, j], ha="center", va="center")
    plt.tight_layout(); plt.savefig(f"{a.keluar}/confusion_matrix_svm.png", dpi=200)
    print("\nTersimpan di", a.keluar)


if __name__ == "__main__":
    main()
