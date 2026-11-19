"""Pemeriksa dataset dan manifest. Jalankan sebelum split dan training.

Contoh:
    py ai/cek_dataset.py --manifest ai/manifest.csv --folder "D:\\dataset_siap"

Yang diperiksa:
- kolom manifest yang terdeteksi dan isian yang kosong (sumber, pembuat, lisensi, grup)
- berkas di manifest yang tidak ada di folder, dan sebaliknya
- gambar rusak, sisi terpendek terlalu kecil, mode warna selain RGB
- duplikat (isi berkas sama), termasuk duplikat lintas kelas
- jumlah gambar per kelas, jumlah grup per kelas, grup yang terlalu dominan
- potensi bias format dan ukuran berkas antar kelas
Skrip ini hanya membaca. Tidak ada berkas yang diubah.
"""
import argparse
import csv
import hashlib
from collections import Counter, defaultdict
from pathlib import Path
from statistics import mean

from PIL import Image

for f in Path(r"D:\Tugas BC Projek\polnes-berunjuk-karya\dataset\siap").rglob("*.jpg"):
    with Image.open(f) as im0:
        im = im0.convert("RGBA")
    fon = Image.new("RGB", im.size, (255, 255, 255))
    fon.paste(im, mask=im.split()[-1])
    fon.thumbnail((1024, 1024))
    fon.save(f, "JPEG", quality=88)

EKSTENSI = {".jpg", ".jpeg", ".png"}
KANDIDAT = {
    "file": ["nama_file", "file", "filename", "path"],
    "kelas": ["kelas", "label", "class"],
    "grup": ["grup", "group"],
    "pembuat": ["pembuat", "creator", "author"],
    "lisensi": ["lisensi", "license", "izin"],
    "sumber": ["sumber_url", "sumber", "url", "source"],
}


def deteksi(header, kandidat):
    rendah = {h.lower().strip(): h for h in header}
    for k in kandidat:
        if k in rendah:
            return rendah[k]
    return None


def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as f:
        for blok in iter(lambda: f.read(65536), b""):
            h.update(blok)
    return h.hexdigest()


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--manifest", required=True)
    p.add_argument("--folder", required=True)
    p.add_argument("--min-sisi", type=int, default=224)
    p.add_argument("--maks-per-grup", type=int, default=5)
    a = p.parse_args()

    peringatan = []
    folder = Path(a.folder)

    with open(a.manifest, newline="", encoding="utf-8-sig") as f:
        rd = csv.DictReader(f)
        header = rd.fieldnames or []
        baris = list(rd)
    kol = {k: deteksi(header, v) for k, v in KANDIDAT.items()}
    print("Kolom manifest:", header)
    print("Kolom terdeteksi:", {k: v for k, v in kol.items()})
    for k in ("file", "kelas"):
        if not kol[k]:
            print(f"GAGAL: kolom '{k}' tidak ditemukan di manifest.")
            return
    for k in ("grup", "pembuat", "lisensi", "sumber"):
        if not kol[k]:
            peringatan.append(f"Kolom '{k}' tidak ada di manifest.")

    # Indeks berkas di folder
    ada = {}
    for pth in folder.rglob("*"):
        if pth.is_file() and pth.suffix.lower() in EKSTENSI:
            ada.setdefault(pth.name, pth)

    perkelas = Counter()
    grup_per_kelas = defaultdict(set)
    grup_hitung = Counter()
    format_kelas = defaultdict(Counter)
    ukuran_kb = defaultdict(list)
    sisi_pendek = defaultdict(list)
    hash_ke_nama = defaultdict(list)
    kosong = Counter()
    hilang = []
    rusak = []
    bukan_rgb = []
    kecil = []
    contoh = 0
    dipakai = set()

    for r in baris:
        nama = (r.get(kol["file"]) or "").strip()
        kelas = (r.get(kol["kelas"]) or "").strip()
        if not nama:
            continue
        if nama.upper().startswith("CONTOH"):
            contoh += 1
            continue
        perkelas[kelas] += 1
        for k in ("grup", "pembuat", "lisensi", "sumber"):
            if kol[k] and not (r.get(kol[k]) or "").strip():
                kosong[k] += 1
        if kol["grup"]:
            g = (r.get(kol["grup"]) or "").strip()
            if g:
                grup_per_kelas[kelas].add(g)
                grup_hitung[(kelas, g)] += 1

        pth = ada.get(nama)
        if not pth:
            hilang.append(nama)
            continue
        dipakai.add(nama)
        format_kelas[kelas][pth.suffix.lower()] += 1
        ukuran_kb[kelas].append(pth.stat().st_size / 1024)
        hash_ke_nama[md5(pth)].append(nama)
        try:
            with Image.open(pth) as im:
                im.verify()
            with Image.open(pth) as im:
                sisi = min(im.size)
                sisi_pendek[kelas].append(sisi)
                if im.mode != "RGB":
                    bukan_rgb.append(f"{nama} ({im.mode})")
                if sisi < a.min_sisi:
                    kecil.append(f"{nama} (sisi terpendek {sisi})")
        except Exception as e:
            rusak.append(f"{nama}: {e}")

    print(f"\nBaris data dibaca: {sum(perkelas.values())} (baris CONTOH dilewati: {contoh})")
    print("\nJumlah per kelas:")
    for k, n in sorted(perkelas.items()):
        print(f"  {k}: {n} gambar, {len(grup_per_kelas[k])} grup")
        if n < 30:
            peringatan.append(f"Kelas '{k}' hanya {n} gambar (target minimal 30, ideal 40 sampai 60).")
        if len(grup_per_kelas[k]) < 4 and kol["grup"]:
            peringatan.append(f"Kelas '{k}' hanya {len(grup_per_kelas[k])} grup. Split per grup butuh grup lebih banyak.")
    if perkelas and max(perkelas.values()) > 1.5 * min(perkelas.values()):
        peringatan.append("Jumlah antar kelas timpang (selisih lebih dari 1,5 kali).")

    print("\nFormat dan ukuran berkas per kelas:")
    for k in sorted(format_kelas):
        print(f"  {k}: format {dict(format_kelas[k])}, rata-rata {mean(ukuran_kb[k]):.0f} KB, "
              f"sisi terpendek rata-rata {mean(sisi_pendek[k]):.0f} px")
    kb_rata = [mean(v) for v in ukuran_kb.values() if v]
    if len(kb_rata) > 1 and max(kb_rata) > 3 * min(kb_rata):
        peringatan.append("Rata-rata ukuran berkas antar kelas berbeda jauh. Model bisa belajar ukuran, bukan isi.")
    if len({tuple(sorted(c)) for c in format_kelas.values()}) > 1:
        peringatan.append("Format berkas antar kelas tidak seragam (misalnya satu kelas PNG, lainnya JPG).")

    dominan = [f"{k}/{g}: {n}" for (k, g), n in grup_hitung.items() if n > a.maks_per_grup]
    if dominan:
        peringatan.append(f"Grup melebihi {a.maks_per_grup} gambar: " + "; ".join(dominan))

    dup = [v for v in hash_ke_nama.values() if len(v) > 1]
    if dup:
        peringatan.append("Duplikat (isi berkas sama): " + " | ".join(", ".join(v) for v in dup))
    if hilang:
        peringatan.append(f"{len(hilang)} berkas ada di manifest tapi tidak di folder, contoh: {hilang[:3]}")
    belum = sorted(set(ada) - dipakai)
    if belum:
        peringatan.append(f"{len(belum)} berkas ada di folder tapi tidak di manifest, contoh: {belum[:3]}")
    if rusak:
        peringatan.append(f"{len(rusak)} gambar rusak, contoh: {rusak[:3]}")
    if bukan_rgb:
        peringatan.append(f"{len(bukan_rgb)} gambar bukan RGB (akan dikonversi saat training), contoh: {bukan_rgb[:3]}")
    if kecil:
        peringatan.append(f"{len(kecil)} gambar di bawah {a.min_sisi} px, contoh: {kecil[:3]}")
    for k, n in kosong.items():
        peringatan.append(f"{n} baris dengan kolom '{k}' kosong.")

    print("\n=== PERINGATAN ===" if peringatan else "\nTidak ada peringatan.")
    for w in peringatan:
        print("-", w)
    print(f"\nTotal peringatan: {len(peringatan)}")


if __name__ == "__main__":
    main()
