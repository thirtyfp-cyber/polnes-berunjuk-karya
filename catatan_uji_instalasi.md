# Catatan uji instalasi bersih

Tanggal uji: 29 November 2026. Tujuan: membuktikan bahwa repositori dapat dipasang dan dijalankan dari nol mengikuti README, sesuai Panduan Proyek Terpadu bagian 11.

## Lingkungan

| Item | Nilai |
| --- | --- |
| Sistem | Windows, PowerShell |
| Folder uji | `D:\uji_bersih` (clone baru dari GitHub, terpisah dari folder pengembangan) |
| Node.js | v24.20.0 |
| Python | 3.12.10 (lingkungan baru `backend\.venv312`) |
| Commit yang diuji | `8bcaabb` (uji awal) dan `3ee4aca` (pemeriksaan berkas terkunci) |

## Langkah dan hasil

| No | Langkah | Hasil |
| --- | --- | --- |
| 1 | `git clone` repositori GitHub | Berhasil (248 objek) |
| 2 | `npm install` | 589 paket terpasang; `npm audit` melaporkan 37 kerentanan (15 low, 11 moderate, 11 high), sama dengan angka di laporan bagian 4.3 |
| 3 | `npx hardhat test` | 18 berkas Solidity terkompilasi; **19 passing** (885 ms) |
| 4 | `py -3.12 -m venv backend\.venv312`, lalu `pip install -r backend\requirements.txt` | Berhasil |
| 5 | `pip check` | "No broken requirements found" |
| 6 | Menaruh `ai\hasil_final\model_final.keras` | Disalin dari komputer pengembangan (21.912.196 byte), bukan diunduh dari Drive |
| 7 | `uvicorn main:app --port 8000` dari folder `backend`; `GET /health` | `{"status":"ok"}` |
| 8 | `POST /predict` dengan `poster_003.jpg` (versi `siap`, 148,3 KiB) | kategori `poster`, confidence **0,7053** (fotografi 0,0973; ilustrasi 0,1975; poster 0,7053); `model_versi` mobilenetv2-final-seed42; 327,5 ms pada permintaan pertama |

Pada langkah 8, angka 0,7053 sama dengan saran CNN pada alur Sepolia (70,53%). Gambar yang sama dalam versi `mentah` (765,11 KiB) memberi kategori `poster` dengan confidence 0,7627 dan 186,5 ms. Kategorinya sama, angkanya bergeser karena ukuran gambar sebelum diperkecil berbeda. Waktu inferensi di sini adalah catatan sesaat, bukan pengukuran formal seperti pada laporan bagian 3.7.

## Versi paket terpasang (`pip freeze`, paket langsung)

fastapi 0.165.0, uvicorn 0.55.0, python-multipart 0.0.34, httpx 0.29.0, python-dotenv 1.2.4, pillow 13.0.0, tensorflow 2.21.0, google-genai 3.6.1.

## Catatan dan batasan

- Saat diuji, `backend\requirements.txt` di GitHub masih memakai batas minimum (`>=`) untuk sebagian besar paket; `pip` memilih versi terbaru, yaitu versi di atas. Berkas yang dikumpulkan sekarang mengunci versi yang sama dengan `==`. Pemasangan ulang dari berkas terkunci (`==`) pada commit 3ee4aca: `pip install -r backend\requirements.txt` tidak memasang paket tambahan (semuanya sudah sesuai) dan `pip check` melaporkan "No broken requirements found". Perbedaan antara 8bcaabb dan 3ee4aca hanya `README.md` dan `backend/requirements.txt`, sehingga uji awal berlaku untuk seluruh kode.
- Model tidak diunduh dari Drive; berkasnya disalin dari komputer pengembangan.
- `.env` dan kunci tidak dipakai. Yang diuji hanya `/health` dan `/predict`, yang tidak membutuhkan kunci. Endpoint `/describe` (Gemini) dan `/pin` (Pinata) tidak diuji di lingkungan bersih.
- Frontend dan MetaMask tidak diuji di lingkungan bersih, dan Sepolia tidak diuji ulang.
- Rekaman `catatan_uji_instalasi.txt` hanya memuat sebagian langkah (berhenti sebelum hasil `/predict`), sehingga tidak dianggap bukti lengkap. Sumber hasil di atas adalah keluaran terminal pada tanggal uji.
