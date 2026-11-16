"""Split dataset per GRUP (bukan per gambar) menjadi train, val, dan test.

Semua gambar dari satu grup (pembuat atau sumber yang sama) selalu berada di
split yang sama, sehingga tidak ada kebocoran gaya pembuat dari train ke test.
Proporsi kelas dijaga sedekat mungkin (stratified).

Contoh:
    py ai/buat_split.py --manifest ai/manifest.csv --keluar ai/split_hasil.csv

Hasil: berkas CSV berisi nama_file, kelas, grup, split. Manifest asli tidak diubah.
Aturan yang diperiksa otomatis: tidak ada grup di dua split, dan jumlah test
per kelas memenuhi batas minimal panduan (10 per kelas, 30 total).
"""
import argparse
import sys

import pandas as pd
from sklearn.model_selection import StratifiedGroupKFold


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--manifest", required=True)
    p.add_argument("--keluar", default="ai/split_hasil.csv")
    p.add_argument("--seed", type=int, default=42)
    p.add_argument("--lipatan-test", type=int, default=3,
                   help="3 berarti test sekitar 1/3 data (cocok untuk 30 gambar per kelas)")
    p.add_argument("--lipatan-val", type=int, default=4,
                   help="4 berarti val sekitar 1/4 dari sisa setelah test dikeluarkan")
    p.add_argument("--min-test-per-kelas", type=int, default=10)
    a = p.parse_args()

    df = pd.read_csv(a.manifest, dtype=str).fillna("")
    df = df[df["nama_file"].str.strip() != ""]
    df = df[~df["nama_file"].str.upper().str.startswith("CONTOH")].reset_index(drop=True)
    if (df["grup"].str.strip() == "").any():
        print("GAGAL: ada baris dengan kolom 'grup' kosong. Isi dulu.")
        sys.exit(1)

    y = df["kelas"].values
    g = df["grup"].values

    # Tahap 1: pisahkan test
    sgkf = StratifiedGroupKFold(n_splits=a.lipatan_test, shuffle=True, random_state=a.seed)
    sisa_idx, test_idx = next(sgkf.split(df, y, g))

    # Tahap 2: pisahkan val dari sisa
    sisa = df.iloc[sisa_idx]
    sgkf2 = StratifiedGroupKFold(n_splits=a.lipatan_val, shuffle=True, random_state=a.seed)
    tr_rel, va_rel = next(sgkf2.split(sisa, sisa["kelas"].values, sisa["grup"].values))
    train_idx = sisa_idx[tr_rel]
    val_idx = sisa_idx[va_rel]

    df["split"] = ""
    df.loc[train_idx, "split"] = "train"
    df.loc[val_idx, "split"] = "val"
    df.loc[test_idx, "split"] = "test"

    # Pemeriksaan
    ok = True
    tabel = pd.crosstab(df["kelas"], df["split"])[["train", "val", "test"]]
    print("Jumlah gambar per kelas dan split:")
    print(tabel.to_string())
    print("\nTotal:", tabel.sum().to_dict())

    bocor = df.groupby("grup")["split"].nunique()
    bocor = bocor[bocor > 1]
    if len(bocor):
        ok = False
        print("\nGAGAL: grup berada di lebih dari satu split:", list(bocor.index)[:10])
    else:
        print("\nOK: tidak ada grup yang muncul di lebih dari satu split.")

    kurang = tabel[tabel["test"] < a.min_test_per_kelas]
    if len(kurang):
        ok = False
        print(f"PERINGATAN: test kurang dari {a.min_test_per_kelas} per kelas untuk:",
              kurang["test"].to_dict())
        print("Tambah gambar dari pembuat berbeda, atau coba --seed lain.")
    if tabel["test"].sum() < 30:
        ok = False
        print("PERINGATAN: total test kurang dari 30 gambar (batas minimal panduan).")
    if (tabel["val"] < 3).any():
        print("CATATAN: validation sangat kecil, hasil validasi mudah berubah-ubah.")

    df[["nama_file", "kelas", "grup", "split"]].to_csv(
        a.keluar, index=False, encoding="utf-8", lineterminator="\n"
    )
    print(f"\nTersimpan: {a.keluar} (seed {a.seed})")
    if not ok:
        print("Ada peringatan di atas. Tinjau sebelum training.")


if __name__ == "__main__":
    main()
