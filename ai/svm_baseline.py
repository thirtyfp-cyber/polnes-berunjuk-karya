import argparse
import time
from pathlib import Path

import cv2
import numpy as np
import pandas as pd
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix, f1_score
from sklearn.svm import SVC


def extract_color_histogram(image_path, bins=(8, 8, 8)):
    image = cv2.imread(str(image_path))
    if image is None:
        return None
    hsv_image = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    hist = cv2.calcHist([hsv_image], [0, 1, 2], None, bins, [0, 180, 0, 256, 0, 256])
    cv2.normalize(hist, hist)
    return hist.flatten()


def main():
    parser = argparse.ArgumentParser(description="SVM baseline untuk klasifikasi karya.")
    parser.add_argument("--manifest", default="manifest.csv")
    parser.add_argument("--image-dir", default="dataset_lokal")
    parser.add_argument("--output", default="reports/svm_baseline_report.txt")
    args = parser.parse_args()

    base_dir = Path(__file__).resolve().parent
    manifest_path = (base_dir / args.manifest).resolve() if not Path(args.manifest).is_absolute() else Path(args.manifest)
    image_dir = (base_dir / args.image_dir).resolve() if not Path(args.image_dir).is_absolute() else Path(args.image_dir)
    output_path = (base_dir / args.output).resolve() if not Path(args.output).is_absolute() else Path(args.output)

    if not manifest_path.exists():
        raise SystemExit(f"Manifest tidak ditemukan: {manifest_path}")
    df = pd.read_csv(manifest_path, dtype=str, keep_default_na=False)
    for col in ["nama_file", "kelas", "split"]:
        if col not in df.columns:
            raise SystemExit(f"Kolom wajib hilang di manifest: {col}")
        df[col] = df[col].astype(str).str.strip()

    X_train, y_train, X_test, y_test = [], [], [], []
    missing = []
    print(f"Manifest: {manifest_path}")
    print(f"Image dir: {image_dir}")
    for _, row in df.iterrows():
        img_path = image_dir / row["nama_file"]
        features = extract_color_histogram(img_path)
        if features is None:
            missing.append(row["nama_file"])
            continue
        if row["split"] == "train":
            X_train.append(features)
            y_train.append(row["kelas"])
        elif row["split"] == "test":
            X_test.append(features)
            y_test.append(row["kelas"])

    if missing:
        print(f"Peringatan: {len(missing)} gambar tidak terbaca: {missing[:5]}{'...' if len(missing) > 5 else ''}")

    X_train, y_train = np.array(X_train), np.array(y_train)
    X_test, y_test = np.array(X_test), np.array(y_test)
    print(f"Train: {len(X_train)} | Test: {len(X_test)}")
    if len(X_train) == 0 or len(X_test) == 0:
        raise SystemExit("Data train atau test kosong. Pastikan manifest memiliki split train dan test yang valid.")

    start = time.perf_counter()
    model = SVC(kernel="linear", random_state=42)
    model.fit(X_train, y_train)
    train_seconds = time.perf_counter() - start

    start = time.perf_counter()
    y_pred = model.predict(X_test)
    infer_seconds = time.perf_counter() - start

    acc = accuracy_score(y_test, y_pred)
    macro_f1 = f1_score(y_test, y_pred, average="macro")
    report = classification_report(y_test, y_pred, digits=4)
    cm = confusion_matrix(y_test, y_pred, labels=sorted(df["kelas"].dropna().unique().tolist()))

    lines = [
        "--- HASIL EVALUASI SVM BASELINE ---",
        f"Train samples: {len(X_train)}",
        f"Test samples: {len(X_test)}",
        f"Accuracy: {acc:.4f}",
        f"Macro-F1: {macro_f1:.4f}",
        f"Train time (s): {train_seconds:.4f}",
        f"Inference time total (s): {infer_seconds:.4f}",
        "",
        "Classification Report:",
        report,
        "Confusion Matrix (labels sorted):",
        str(cm),
    ]
    text = "\n".join(lines)
    print("\n" + text)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(text, encoding="utf-8")
    print(f"\nLaporan disimpan: {output_path}")


if __name__ == "__main__":
    main()