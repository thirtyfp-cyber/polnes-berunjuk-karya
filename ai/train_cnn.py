"""Training CNN (transfer learning MobileNetV2) dengan dua konfigurasi terkontrol.

  frozen    : bobot pralatih dibekukan, hanya lapisan klasifikasi yang dilatih
  finetune  : fase 1 sama seperti frozen, fase 2 membuka sebagian lapisan atas
              dengan laju belajar kecil

Satu variabel yang berbeda antar konfigurasi (fine-tuning), split dan seed sama.
Model dipilih dari hasil validation. Test hanya dihitung sekali di akhir.

Contoh (di Colab atau lokal):
    python ai/train_cnn.py --split ai/split_hasil.csv --gambar /content/dataset/siap --konfigurasi frozen
    python ai/train_cnn.py --split ai/split_hasil.csv --gambar /content/dataset/siap --konfigurasi finetune

Keluaran di ai/hasil/<konfigurasi>/ : model .keras, metrik .json, confusion matrix .png,
riwayat training .csv, dan kelas.json.
"""
import argparse
import json
import platform
import random
import time
from pathlib import Path

import numpy as np
import pandas as pd
import tensorflow as tf
from sklearn.metrics import (accuracy_score, classification_report,
                             confusion_matrix, f1_score)

EKSTENSI = {".jpg", ".jpeg", ".png"}


def atur_seed(seed):
    random.seed(seed)
    np.random.seed(seed)
    tf.keras.utils.set_random_seed(seed)


def petakan_berkas(folder):
    peta = {}
    for p in Path(folder).rglob("*"):
        if p.is_file() and p.suffix.lower() in EKSTENSI:
            peta.setdefault(p.name, str(p))
    return peta


def buat_dataset(paths, labels, ukuran, batch, acak, seed):
    def muat(path, label):
        data = tf.io.read_file(path)
        img = tf.io.decode_image(data, channels=3, expand_animations=False)
        img.set_shape([None, None, 3])
        img = tf.image.resize(img, (ukuran, ukuran))
        return img, label

    ds = tf.data.Dataset.from_tensor_slices((paths, labels))
    if acak:
        ds = ds.shuffle(len(paths), seed=seed, reshuffle_each_iteration=True)
    ds = ds.map(muat, num_parallel_calls=tf.data.AUTOTUNE)
    return ds.batch(batch).prefetch(tf.data.AUTOTUNE)


def buat_model(n_kelas, ukuran, pralatih):
    L = tf.keras.layers
    basis = tf.keras.applications.MobileNetV2(
        input_shape=(ukuran, ukuran, 3), include_top=False,
        weights="imagenet" if pralatih else None,
    )
    basis.trainable = False

    masuk = tf.keras.Input(shape=(ukuran, ukuran, 3))
    # Augmentasi hanya aktif saat training (lapisan Keras otomatis nonaktif saat evaluasi)
    x = L.RandomFlip("horizontal")(masuk)
    x = L.RandomRotation(0.05)(x)
    x = L.RandomZoom(0.1)(x)
    x = L.RandomContrast(0.1)(x)
    x = L.Rescaling(1.0 / 127.5, offset=-1.0)(x)  # skala MobileNetV2: [-1, 1]
    x = basis(x, training=False)  # batch norm tetap mode inferensi
    x = L.GlobalAveragePooling2D()(x)
    x = L.Dropout(0.3)(x)
    keluar = L.Dense(n_kelas, activation="softmax")(x)
    return tf.keras.Model(masuk, keluar), basis


def kompilasi(model, lr):
    model.compile(
        optimizer=tf.keras.optimizers.Adam(lr),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )


def prediksi(model, ds):
    y_true, y_pred = [], []
    for x, y in ds:
        p = model.predict(x, verbose=0)
        y_pred.extend(np.argmax(p, axis=1).tolist())
        y_true.extend(y.numpy().tolist())
    return np.array(y_true), np.array(y_pred)


def metrik(y_true, y_pred, nama_kelas):
    labels = list(range(len(nama_kelas)))
    return {
        "jumlah": int(len(y_true)),
        "accuracy": float(accuracy_score(y_true, y_pred)),
        "macro_f1": float(f1_score(y_true, y_pred, average="macro", labels=labels, zero_division=0)),
        "laporan": classification_report(
            y_true, y_pred, labels=labels, target_names=nama_kelas,
            output_dict=True, zero_division=0),
        "confusion_matrix": confusion_matrix(y_true, y_pred, labels=labels).tolist(),
    }


def simpan_cm(cm, nama_kelas, judul, path):
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
    except ImportError:
        print("matplotlib tidak tersedia, gambar confusion matrix dilewati.")
        return
    fig, ax = plt.subplots(figsize=(4.5, 4))
    ax.imshow(cm, cmap="Blues")
    ax.set_xticks(range(len(nama_kelas)), nama_kelas, rotation=30)
    ax.set_yticks(range(len(nama_kelas)), nama_kelas)
    ax.set_xlabel("Prediksi")
    ax.set_ylabel("Sebenarnya")
    ax.set_title(judul)
    for i in range(len(nama_kelas)):
        for j in range(len(nama_kelas)):
            ax.text(j, i, cm[i][j], ha="center", va="center",
                    color="white" if cm[i][j] > np.max(cm) / 2 else "black")
    fig.tight_layout()
    fig.savefig(path, dpi=150)
    plt.close(fig)


def waktu_inferensi(model, paths, ukuran):
    """Rata-rata waktu per gambar (muat berkas + resize + prediksi), satu gambar per kali."""
    def siapkan(p):
        data = tf.io.read_file(p)
        img = tf.io.decode_image(data, channels=3, expand_animations=False)
        img = tf.image.resize(img, (ukuran, ukuran))
        return tf.expand_dims(img, 0)
    model(siapkan(paths[0]), training=False)  # pemanasan
    t0 = time.perf_counter()
    for p in paths:
        model(siapkan(p), training=False)
    return (time.perf_counter() - t0) / len(paths) * 1000.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--split", required=True, help="CSV hasil buat_split.py")
    ap.add_argument("--gambar", required=True, help="folder induk gambar (subfolder boleh)")
    ap.add_argument("--konfigurasi", choices=["frozen", "finetune"], required=True)
    ap.add_argument("--ukuran", type=int, default=224)
    ap.add_argument("--batch", type=int, default=16)
    ap.add_argument("--epoch-kepala", type=int, default=30)
    ap.add_argument("--epoch-finetune", type=int, default=20)
    ap.add_argument("--lapisan-dibuka", type=int, default=30,
                    help="jumlah lapisan teratas basis yang dilatih pada fine-tuning")
    ap.add_argument("--seed", type=int, default=42)
    ap.add_argument("--keluar", default="ai/hasil")
    ap.add_argument("--tanpa-bobot-pralatih", action="store_true",
                    help="HANYA untuk uji kode. Jangan dipakai untuk hasil laporan.")
    a = ap.parse_args()

    atur_seed(a.seed)
    keluar = Path(a.keluar) / a.konfigurasi
    keluar.mkdir(parents=True, exist_ok=True)

    df = pd.read_csv(a.split, dtype=str)
    peta = petakan_berkas(a.gambar)
    hilang = [n for n in df["nama_file"] if n not in peta]
    if hilang:
        raise SystemExit(f"{len(hilang)} berkas tidak ditemukan di {a.gambar}, contoh: {hilang[:3]}")
    df["path"] = df["nama_file"].map(peta)

    nama_kelas = sorted(df["kelas"].unique())
    idx = {k: i for i, k in enumerate(nama_kelas)}
    df["y"] = df["kelas"].map(idx)
    (keluar / "kelas.json").write_text(json.dumps(
        {"kelas": nama_kelas, "ukuran_input": a.ukuran}, indent=2), encoding="utf-8")

    bagian = {s: df[df["split"] == s] for s in ["train", "val", "test"]}
    for s, d in bagian.items():
        print(s, len(d), d["kelas"].value_counts().to_dict())
    ds = {
        s: buat_dataset(d["path"].tolist(), d["y"].astype("int32").tolist(),
                        a.ukuran, a.batch, acak=(s == "train"), seed=a.seed)
        for s, d in bagian.items()
    }

    model, basis = buat_model(len(nama_kelas), a.ukuran, not a.tanpa_bobot_pralatih)
    path_model = keluar / f"model_{a.konfigurasi}.keras"
    cb = [
        tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=6,
                                         restore_best_weights=True),
        tf.keras.callbacks.ModelCheckpoint(str(path_model), monitor="val_loss",
                                           save_best_only=True),
    ]

    riwayat = []
    t_latih = time.perf_counter()

    kompilasi(model, 1e-3)
    h1 = model.fit(ds["train"], validation_data=ds["val"], epochs=a.epoch_kepala,
                   callbacks=cb, verbose=2)
    riwayat.append(pd.DataFrame(h1.history).assign(fase="kepala"))

    if a.konfigurasi == "finetune":
        basis.trainable = True
        for lap in basis.layers[:-a.lapisan_dibuka]:
            lap.trainable = False
        for lap in basis.layers:  # batch norm tetap beku agar statistik tidak rusak
            if isinstance(lap, tf.keras.layers.BatchNormalization):
                lap.trainable = False
        kompilasi(model, 1e-5)
        h2 = model.fit(ds["train"], validation_data=ds["val"], epochs=a.epoch_finetune,
                       callbacks=[
                           tf.keras.callbacks.EarlyStopping(monitor="val_loss", patience=6,
                                                            restore_best_weights=True),
                           tf.keras.callbacks.ModelCheckpoint(str(path_model), monitor="val_loss",
                                                              save_best_only=True)],
                       verbose=2)
        riwayat.append(pd.DataFrame(h2.history).assign(fase="finetune"))

    durasi = time.perf_counter() - t_latih
    pd.concat(riwayat, ignore_index=True).to_csv(keluar / "riwayat.csv", index=False)

    # Muat ulang model terbaik (berdasarkan val_loss) untuk evaluasi akhir
    model = tf.keras.models.load_model(path_model)
    hasil = {}
    for s in ["val", "test"]:
        yt, yp = prediksi(model, ds[s])
        hasil[s] = metrik(yt, yp, nama_kelas)
        simpan_cm(np.array(hasil[s]["confusion_matrix"]), nama_kelas,
                  f"{a.konfigurasi} ({s})", keluar / f"cm_{s}.png")
        print(f"[{s}] accuracy {hasil[s]['accuracy']:.3f}  macro-F1 {hasil[s]['macro_f1']:.3f}")

    ms = waktu_inferensi(model, bagian["test"]["path"].tolist(), a.ukuran)
    info = {
        "konfigurasi": a.konfigurasi,
        "seed": a.seed,
        "ukuran_input": a.ukuran,
        "batch": a.batch,
        "bobot_pralatih": not a.tanpa_bobot_pralatih,
        "lapisan_dibuka": a.lapisan_dibuka if a.konfigurasi == "finetune" else 0,
        "durasi_training_detik": round(durasi, 1),
        "waktu_inferensi_ms_per_gambar": round(ms, 1),
        "perangkat": [d.name for d in tf.config.list_physical_devices()],
        "tensorflow": tf.__version__,
        "python": platform.python_version(),
        "val": hasil["val"],
        "test": hasil["test"],
    }
    (keluar / f"metrik_{a.konfigurasi}.json").write_text(
        json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Waktu inferensi rata-rata: {ms:.1f} ms per gambar")
    print(f"Hasil tersimpan di {keluar}")


if __name__ == "__main__":
    main()
