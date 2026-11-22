import argparse
from pathlib import Path

import pandas as pd

REQUIRED_COLS = [
    "nama_file",
    "kelas",
    "sumber_url",
    "pembuat",
    "lisensi",
    "grup",
    "split",
    "pengumpul",
    "catatan",
]
ALLOWED_CLASSES = {"ilustrasi", "fotografi", "poster_desain"}
ALLOWED_SPLITS = {"", "train", "test"}


def fail(errors, msg):
    errors.append(msg)


def main():
    parser = argparse.ArgumentParser(description="Validasi manifest dataset AI.")
    parser.add_argument("--manifest", default="manifest.csv")
    parser.add_argument("--image-dir", default="dataset_lokal")
    parser.add_argument("--min-test-per-class", type=int, default=10)
    parser.add_argument("--min-test-total", type=int, default=30)
    args = parser.parse_args()

    manifest_path = Path(args.manifest)
    image_dir = Path(args.image_dir)
    errors = []
    warnings = []

    if not manifest_path.exists():
        raise SystemExit(f"ERROR: manifest tidak ditemukan: {manifest_path}")

    df = pd.read_csv(manifest_path, dtype=str, keep_default_na=False)
    missing_cols = [c for c in REQUIRED_COLS if c not in df.columns]
    if missing_cols:
        raise SystemExit(f"ERROR: kolom wajib hilang: {missing_cols}")

    for col in REQUIRED_COLS:
        df[col] = df[col].astype(str).str.strip()

    if df.empty:
        fail(errors, "Manifest kosong. Isi data asli sebelum split/training.")

    contoh_rows = df[df["nama_file"].str.contains("CONTOH_hapus_baris_ini", case=False, na=False)]
    if not contoh_rows.empty:
        fail(errors, f"Masih ada {len(contoh_rows)} baris CONTOH_*; hapus sebelum lanjut.")

    placeholder_tokens = ("TODO", "PERLU_VERIFIKASI", "CONTOH")
    for idx, row in df.iterrows():
        row_no = idx + 2
        for col in REQUIRED_COLS:
            if col in {"split", "catatan"}:
                continue
            if not row[col]:
                fail(errors, f"Baris {row_no}: kolom '{col}' wajib diisi.")
            elif any(tok in row[col].upper() for tok in placeholder_tokens):
                fail(errors, f"Baris {row_no}: kolom '{col}' masih placeholder: {row[col]}")

        if row["kelas"] and row["kelas"] not in ALLOWED_CLASSES:
            fail(errors, f"Baris {row_no}: kelas '{row['kelas']}' tidak valid.")

        if row["split"] not in ALLOWED_SPLITS:
            fail(errors, f"Baris {row_no}: split '{row['split']}' harus kosong/train/test.")

        if row["nama_file"]:
            img_path = image_dir / row["nama_file"]
            if not img_path.exists():
                fail(errors, f"Baris {row_no}: file tidak ditemukan di {image_dir}: {row['nama_file']}")

    if not df.empty and df["nama_file"].duplicated().any():
        dups = df[df["nama_file"].duplicated()]["nama_file"].tolist()
        fail(errors, f"nama_file duplikat: {dups}")

    if not df.empty and (df["grup"] != "").any():
        leaked = df[df["grup"] != ""].groupby("grup")["split"].nunique()
        leaked = leaked[leaked > 1]
        if not leaked.empty:
            fail(errors, f"Grup bocor antar split: {leaked.index.tolist()}")

    split_filled = df[df["split"].isin(["train", "test"])]
    if split_filled.empty:
        warnings.append("Kolom split belum diisi. Jalankan split_dataset.py setelah data siap.")
    else:
        test_df = df[df["split"] == "test"]
        total_test = len(test_df)
        if total_test < args.min_test_total:
            fail(errors, f"Total test {total_test} < {args.min_test_total}.")
        for kelas in sorted(ALLOWED_CLASSES):
            n = len(test_df[test_df["kelas"] == kelas])
            if n < args.min_test_per_class:
                fail(errors, f"Test kelas '{kelas}' {n} < {args.min_test_per_class}.")

    print(f"Manifest: {manifest_path}")
    print(f"Baris data: {len(df)}")
    if not df.empty:
        print("Jumlah per kelas:")
        print(df["kelas"].value_counts().to_string())
        print("Jumlah per split:")
        print(df["split"].replace("", "<kosong>").value_counts().to_string())
    for w in warnings:
        print(f"WARNING: {w}")
    if errors:
        print(f"\nINVALID: {len(errors)} masalah")
        for e in errors:
            print(f"- {e}")
        raise SystemExit(1)
    print("\nVALID: manifest lolos pemeriksaan dasar.")


if __name__ == "__main__":
    main()
