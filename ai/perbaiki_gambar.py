"""Memperbaiki gambar yang berkas aslinya bukan JPEG (misalnya AVIF atau PNG yang
hanya diganti nama menjadi .jpg) atau yang punya lapisan transparan.

Hanya berkas bermasalah yang diubah. Berkas yang sudah benar tidak disentuh.
Gambar transparan diletakkan di atas latar putih, lalu disimpan sebagai JPEG asli
dengan nama yang sama. Ukuran gambar tidak diubah.

Contoh:
    py ai/perbaiki_gambar.py "D:\\Tugas BC Projek\\polnes-berunjuk-karya\\dataset\\siap"
"""
import sys
from pathlib import Path

from PIL import Image

EKSTENSI = {".jpg", ".jpeg", ".png"}


def main():
    if len(sys.argv) != 2:
        print('Pemakaian: py ai/perbaiki_gambar.py "<folder gambar>"')
        return
    folder = Path(sys.argv[1])
    diperbaiki, gagal = [], []

    for f in sorted(folder.rglob("*")):
        if not (f.is_file() and f.suffix.lower() in EKSTENSI):
            continue
        try:
            with Image.open(f) as im:
                format_asli = im.format
                mode = im.mode
                perlu = format_asli != "JPEG" or mode != "RGB"
                if not perlu:
                    continue
                rgba = im.convert("RGBA")
            latar = Image.new("RGB", rgba.size, (255, 255, 255))
            latar.paste(rgba, mask=rgba.split()[-1])
            latar.save(f, "JPEG", quality=90)
            diperbaiki.append(f"{f.name} (format asli {format_asli}, mode {mode})")
        except Exception as e:
            gagal.append(f"{f.name}: {e}")

    print(f"Diperbaiki: {len(diperbaiki)}")
    for d in diperbaiki:
        print("  -", d)
    print(f"Gagal: {len(gagal)}")
    for g in gagal:
        print("  -", g)


if __name__ == "__main__":
    main()
