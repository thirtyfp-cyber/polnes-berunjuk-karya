import argparse
import random
from pathlib import Path

import pandas as pd


def buat_split(manifest_path, seed=42, min_test_per_class=10, min_test_total=30):
    df = pd.read_csv(manifest_path, dtype=str, keep_default_na=False)
    required = {"nama_file", "kelas", "grup"}
    missing = required - set(df.columns)
    if missing:
        raise SystemExit(f"Kolom wajib hilang: {sorted(missing)}")
    if df.empty:
        raise SystemExit("Manifest kosong.")

    for col in ["nama_file", "kelas", "grup", "split"]:
        if col in df.columns:
            df[col] = df[col].astype(str).str.strip()

    df["split"] = "train"
    grup_unik = [g for g in df["grup"].dropna().unique().tolist() if g]
    random.Random(seed).shuffle(grup_unik)

    test_counts = {k: 0 for k in sorted(df["kelas"].unique())}
    test_groups = []
    for grup in grup_unik:
        cek_kelas = all(test_counts.get(k, 0) >= min_test_per_class for k in test_counts)
        cek_total = sum(test_counts.values()) >= min_test_total
        if cek_kelas and cek_total:
            break
        test_groups.append(grup)
        for kelas in df.loc[df["grup"] == grup, "kelas"]:
            if kelas in test_counts:
                test_counts[kelas] += 1

    df.loc[df["grup"].isin(test_groups), "split"] = "test"

    leaked = df.groupby("grup")["split"].nunique()
    leaked = leaked[leaked > 1]
    if not leaked.empty:
        raise SystemExit(f"Grup bocor antar split: {leaked.index.tolist()}")

    test_df = df[df["split"] == "test"]
    for kelas, n in test_counts.items():
        got = int((test_df["kelas"] == kelas).sum())
        if got < min_test_per_class:
            print(f"WARNING: test kelas '{kelas}' hanya {got} (<{min_test_per_class})")
    if len(test_df) < min_test_total:
        print(f"WARNING: total test hanya {len(test_df)} (<{min_test_total})")

    df.to_csv(manifest_path, index=False)
    print(f"Manifest: {manifest_path}")
    print("Distribusi Data (Train vs Test):")
    print(pd.crosstab(df["kelas"], df["split"]))
    print(f"grup_bocor= {df.groupby('grup')['split'].nunique().gt(1).sum()}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Split manifest train/test berbasis grup.")
    parser.add_argument("--manifest", default="manifest.csv")
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--min-test-per-class", type=int, default=10)
    parser.add_argument("--min-test-total", type=int, default=30)
    args = parser.parse_args()
    buat_split(Path(args.manifest), args.seed, args.min_test_per_class, args.min_test_total)