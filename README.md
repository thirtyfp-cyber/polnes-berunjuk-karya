# Polnes Berunjuk Karya: Tiket NFT Pameran Kampus

Tiket NFT Pameran Kampus dengan Klasifikasi Karya Berbasis CNN dan Deskripsi Otomatis LLM.

Proyek akhir terpadu mata kuliah **Kecerdasan Buatan** dan **Teknologi Blockchain (TIM4201)**, D4 Teknik Informatika Multimedia, Politeknik Negeri Samarinda. Dosen pengampu: Muhammad Farman Andrijasa.

> **Catatan:** "Polnes Berunjuk Karya" adalah acara **simulasi** untuk proyek akhir. Bukan kegiatan resmi Politeknik Negeri Samarinda. Seluruh transaksi memakai aset latihan di jaringan lokal dan testnet Sepolia.

Repositori: https://github.com/thirtyfp-cyber/polnes-berunjuk-karya

---

## 1. Ringkasan

Panitia mengunggah foto karya pameran. CNN menyarankan kategori karya (zona), dan LLM menyusun draf deskripsi. Panitia meninjau hasilnya, lalu poster dan metadata diunggah ke IPFS. Panitia menandatangani transaksi di MetaMask, dan kontrak ERC-721 menerbitkan tiket dengan kuota per zona. Petugas melakukan check-in, dan tiket yang sudah dipakai ditolak.

Alur utama:

```
Unggah karya -> CNN + LLM -> tinjau panitia -> IPFS (CID) -> tanda tangan MetaMask
-> kontrak menerbitkan tiket -> peserta verifikasi -> petugas check-in -> tiket sama ditolak
```

Prinsip: AI hanya memberi **saran**. Kewenangan (kuota, peran, check-in) ditegakkan oleh **kontrak**, bukan oleh hasil AI atau tombol di UI.

## 2. Anggota dan peran

| Anggota         | Area utama                | Folder                            | Tanggung jawab                                                   |
| --------------- | ------------------------- | --------------------------------- | ---------------------------------------------------------------- |
| A: Fauzan [NIM] | Blockchain inti           | `contracts/`, `test/`, `scripts/` | Kontrak, test, keamanan, deploy Sepolia, catatan gas             |
| B: Idan [NIM]   | Web3 dan IPFS             | `frontend/`                       | UI, MetaMask, penanganan error, unggah IPFS                      |
| C: Rifki [NIM]  | AI model                  | `ai/`                             | Dataset, manifest, split, CNN, SVM, evaluasi                     |
| D: Sahwa [NIM]  | LLM, backend, dokumentasi | `backend/`, `laporan/`            | API `/predict`, LLM, 10 skenario evaluasi, laporan, video, slide |

Semua anggota tetap memahami sisi AI dan Blockchain. Pasangan review silang:

| Pengulas | Yang direview                               |
| -------- | ------------------------------------------- |
| A        | Pekerjaan C (split, metrik, training)       |
| C        | Pekerjaan A (test kontrak)                  |
| B        | Pekerjaan D (format API, tampilan hasil AI) |
| D        | Pekerjaan B (alur wallet, pesan error)      |

## 3. Struktur folder

```
polnes-berunjuk-karya/
  contracts/        Kontrak Solidity (TiketPameran.sol)
  test/             Automated test Hardhat
  scripts/          Script deploy
  frontend/         Halaman web (HTML, JavaScript, Ethers.js)
  ai/               Dataset manifest, skrip training, evaluasi   (akan dibuat)
  backend/          API Python untuk inferensi                   (akan dibuat)
  docs/             Konteks proyek, spesifikasi metadata
  laporan/          Catatan, bukti, laporan akhir                (akan dibuat)
```

## 4. Teknologi

| Bagian        | Teknologi                                                                 |
| ------------- | ------------------------------------------------------------------------- |
| Kontrak       | Solidity ^0.8.20, OpenZeppelin Contracts 5.0.2, Hardhat 2                 |
| Standar token | ERC-721 (`ERC721URIStorage`) dengan `AccessControl`                       |
| Web           | HTML, JavaScript, Ethers.js 6.13.4, MetaMask                              |
| Penyimpanan   | IPFS dengan layanan pinning Pinata (paket gratis), diunggah lewat backend |
| AI            | Python 3.10 atau 3.11, TensorFlow/Keras, scikit-learn                     |
| Backend       | FastAPI, Uvicorn (port 8000)                                              |
| LLM           | Gemini API (paket gratis), dengan deskripsi templat sebagai cadangan      |
| Jaringan      | Hardhat lokal (chain ID 31337), lalu Sepolia untuk bukti akhir            |

## 5. Prasyarat

- Node.js versi LTS, Git, VS Code
- MetaMask dengan **wallet latihan terpisah** dari wallet pribadi
- Python 3.10 atau lebih baru (untuk `ai/` dan `backend/`)

## 6. Instalasi

```powershell
git clone https://github.com/thirtyfp-cyber/polnes-berunjuk-karya.git
cd polnes-berunjuk-karya
npm install
npx hardhat test
```

Hasil yang diharapkan: **19 passing**.

Atur identitas Git masing-masing:

```powershell
git config --global user.name "Nama Kamu"
git config --global user.email "email-github-kamu@contoh.com"
```

## 6b. Persiapan per anggota

Semua anggota mengerjakan di komputer masing-masing dan memakai asisten AI masing-masing. Langkah umum: clone repo, `git checkout -b nama-branch`, lalu ikuti bagian peran kalian.

**A: Fauzan (Blockchain)**: `npm install`, `npx hardhat test`. Buat wallet Sepolia khusus latihan dan isi dari faucet. Simpan kunci hanya di `.env` lokal.

**B: Idan (Frontend)**: `npm install`, jalankan `npx hardhat node`, deploy, lalu `npx serve frontend`. Unggah ke IPFS memanggil `POST http://localhost:8000/pin`, bukan langsung ke Pinata.

**C: Rifki (AI)**:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install tensorflow scikit-learn pandas pillow matplotlib
```

Dataset dan model disimpan di Google Drive, di Git hanya `ai/manifest.csv` dan skrip.

**D: Sahwa (Backend dan LLM)**:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install fastapi uvicorn python-multipart requests python-dotenv google-genai pillow
copy .env.example .env
uvicorn backend.main:app --reload --port 8000
```

Isi `.env` dengan kunci milik sendiri. Berkas `.env` tidak pernah di-commit.

## 7. Menjalankan secara lokal

Gunakan dua jendela terminal, keduanya di folder proyek.

**Terminal 1** (biarkan berjalan):

```powershell
npx hardhat node
```

**Terminal 2:**

```powershell
npx hardhat run scripts/deploy.js --network localhost
npx serve frontend
```

Script deploy membuat `frontend/config.js` (alamat kontrak dan ABI) secara otomatis, serta tiga zona contoh dengan kuota 5.

Pengaturan MetaMask untuk mode lokal:

| Isian           | Nilai                   |
| --------------- | ----------------------- |
| Network name    | Hardhat Lokal           |
| RPC URL         | `http://127.0.0.1:8545` |
| Chain ID        | `31337`                 |
| Currency symbol | ETH                     |

Akun latihan dari node:

| Akun              | Peran             |
| ----------------- | ----------------- |
| Account #0        | Panitia dan admin |
| Account #1        | Petugas check-in  |
| Account #2 dan #3 | Peserta           |

Setiap node lokal dimulai dari nol. Setelah node dijalankan ulang, di MetaMask pilih **Settings, Advanced, Clear activity tab data**, lalu deploy ulang.

> Private key akun Hardhat bersifat **publik**. Pakai hanya di jaringan lokal. Jangan pernah dipakai di Sepolia atau jaringan sungguhan.

## 8. Pengujian

```powershell
npx hardhat test
npx hardhat coverage
```

Status saat ini: 19 test lulus, coverage 100% (statements, branches, functions, lines) pada `TiketPameran.sol`. Coverage tidak membuktikan kontrak bebas celah. Keamanan dianalisis terpisah di laporan.

## 9. Format data bersama

Format ini **tidak diubah sepihak**. Perubahan harus disepakati lewat issue GitHub dan dicatat di `docs/KONTEKS_PROYEK.md`.

Respons API prediksi (`backend/`, dipakai `frontend/`):

```json
{
  "kategori": "ilustrasi",
  "confidence": 0.91,
  "deskripsi": "Draf deskripsi dari LLM...",
  "model_versi": "mobilenetv2-ft-v1"
}
```

Metadata tiket di IPFS:

```json
{
  "name": "Tiket Zona Ilustrasi #1",
  "description": "Deskripsi final yang sudah ditinjau panitia",
  "image": "ipfs://CID_POSTER",
  "category": "ilustrasi",
  "creator": "sumber karya dan izin",
  "ai_assisted": true,
  "metadata_version": "1.0"
}
```

Data pribadi (NIM, nama peserta) **tidak boleh** masuk ke blockchain atau IPFS.

## 10. Alur kerja Git

1. `git pull` sebelum mulai bekerja.
2. Kerjakan di branch sendiri, misalnya `fitur-frontend`.
3. `git add .`, `git commit -m "pesan jelas"`, `git push`.
4. Buka Pull Request ke `main`. Satu anggota lain mereview sebelum Merge.
5. Hanya ubah folder milik sendiri, kecuali sudah disepakati.
6. Jalankan `git status` sebelum commit untuk memastikan tidak ada `.env` atau file rahasia.

Jangan pernah menyimpan di repositori: `.env`, private key, seed phrase, API key (misalnya Pinata), `node_modules`, dataset besar, dan model berukuran besar. Dataset dan model disimpan di Google Drive kelompok dan ditautkan di bawah.

## 11. Tautan bersama

| Isi                         | Tautan                                                         |
| --------------------------- | -------------------------------------------------------------- |
| Folder Google Drive dataset | [isi tautan]                                                   |
| Folder pengumpulan akhir    | [isi tautan]                                                   |
| Daftar issue                | https://github.com/thirtyfp-cyber/polnes-berunjuk-karya/issues |

## 12. Status pengerjaan

| Fase | Isi                                              | Status   |
| ---- | ------------------------------------------------ | -------- |
| 0    | Persiapan alat dan repo                          | Selesai  |
| 1    | Smart contract tiket                             | Selesai  |
| 2    | 19 test, coverage 100%                           | Selesai  |
| 3    | Frontend dan MetaMask                            | Berjalan |
| 4    | IPFS (poster dan metadata)                       | Belum    |
| 5    | Dataset dan model AI (CNN, SVM)                  | Belum    |
| 6    | LLM dan integrasi AI ke web                      | Belum    |
| 7    | Deploy Sepolia, uji alur, uji pengguna, keamanan | Belum    |
| 8    | Laporan, video, slide, folder pengumpulan        | Belum    |

## 13. Bukti deployment (diisi saat Fase 7)

| Isian                     | Nilai    |
| ------------------------- | -------- |
| Jaringan                  | Sepolia  |
| Chain ID                  | 11155111 |
| Alamat kontrak            | [isi]    |
| Transaksi deploy          | [isi]    |
| gasUsed mint dan transfer | [isi]    |

## 14. Bantuan AI dan integritas akademik

Bantuan AI untuk kode atau penulisan dicatat di `laporan/log_kontribusi.md` (kolom "bantuan AI") dan dinyatakan di laporan akhir. Setiap anggota bertanggung jawab atas kode yang di-commit dan harus mampu menjelaskannya. Hasil test, coverage, receipt, dan status deployment **tidak direkayasa**.

## 15. Referensi

- ERC-721: https://eips.ethereum.org/EIPS/eip-721
- OpenZeppelin Contracts: https://docs.openzeppelin.com/contracts
- Hardhat: https://hardhat.org
- Ethers.js: https://docs.ethers.org
- IPFS: https://docs.ipfs.tech
