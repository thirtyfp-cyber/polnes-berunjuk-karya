# Polnes Berunjuk Karya

Tiket NFT Pameran Kampus dengan Klasifikasi Karya Berbasis CNN dan Deskripsi Otomatis LLM.
Proyek akhir terpadu TIM4201 (Kecerdasan Buatan dan Teknologi Blockchain), D4 Teknik Informatika Multimedia, Politeknik Negeri Samarinda.

"Polnes Berunjuk Karya" adalah acara **simulasi**, bukan acara resmi kampus.

> Konteks lengkap dan keputusan final ada di `KONTEKS_PROYEK.md`.

## Struktur folder

| Folder | Isi | Penanggung jawab |
|---|---|---|
| `contracts/`, `test/`, `scripts/` | Smart contract, test, deploy | A (Fauzan) |
| `frontend/` | Antarmuka, MetaMask, unggah IPFS | B (Idan) |
| `ai/` | Dataset, manifest, CNN, SVM | C (Rifki) |
| `backend/`, `laporan/` | Backend FastAPI, LLM, laporan | D (Sahwa) |

## Port yang dipakai

| Layanan | Alamat |
|---|---|
| Node Hardhat | http://127.0.0.1:8545 |
| Frontend | http://localhost:3000 |
| Backend | http://localhost:8000 (dokumentasi: http://localhost:8000/docs) |

## Menjalankan backend (Windows, PowerShell)

Butuh Python 3.10 atau 3.11.

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Salin .env.example di root repo menjadi .env, lalu isi PINATA_JWT
copy ..\.env.example ..\.env

python -m uvicorn main:app --reload --port 8000
```

Jika `Activate.ps1` diblokir, jalankan sekali: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

Buka http://localhost:8000/docs untuk mencoba endpoint langsung dari browser.

## Endpoint

| Endpoint | Fungsi | Status |
|---|---|---|
| `GET /health` | Cek layanan hidup. Balasan: `{"status": "ok"}` | Jadi |
| `POST /predict` | Kirim gambar (field `file`), terima kategori, confidence, deskripsi, model_versi | **Data contoh** (model CNN dan LLM belum terhubung) |
| `POST /pin` | Kirim berkas (multipart, field `file`) atau JSON metadata, terima CID dari Pinata | Jadi, butuh `PINATA_JWT` |

Catatan `/predict`: selama `model_versi` bernilai `data-contoh`, hasilnya bukan inferensi model dan tidak boleh dilaporkan sebagai hasil AI.

Kode error yang dipakai: 400 (berkas rusak/kosong/bukan gambar), 413 (lebih dari 10 MB), 415 (tipe konten salah), 502 (Pinata gagal), 503 (`PINATA_JWT` belum diisi).

## Rahasia

`.env` hanya di laptop masing-masing dan **tidak boleh di-commit**. Isi `.env.example`:

```
PINATA_JWT=
GEMINI_API_KEY=
```

## Bantuan AI

Bantuan asisten AI dicatat per sesi di `laporan/log_kontribusi.md` dan dinyatakan di laporan akhir.
