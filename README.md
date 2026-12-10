# Polnes Berunjuk Karya: Tiket NFT Pameran Kampus

Tiket NFT pameran kampus dengan klasifikasi karya berbasis CNN dan deskripsi otomatis berbasis LLM.

Proyek akhir terpadu mata kuliah **Kecerdasan Buatan** dan **Teknologi Blockchain (TIM4201)**, D4 Teknik Informatika Multimedia, Politeknik Negeri Samarinda. Dosen pengampu: M. Farman Andrijasa, S.Kom., M.Kom., Ph.D.

Nama Anggota kelompok:
1.Abdurrahman Raher Azzahidan. R
2.Rifki Riyandi
3.Muhammad Fauzan Mubarak
4.Sahwa Ghaida Sanatiyah

> **Catatan:** "Polnes Berunjuk Karya" adalah acara **simulasi** untuk proyek akhir, bukan kegiatan resmi Politeknik Negeri Samarinda. Seluruh transaksi memakai aset latihan di jaringan lokal dan testnet Sepolia.

- Repositori: https://github.com/thirtyfp-cyber/polnes-berunjuk-karya
- Versi rilis atau commit yang dikumpulkan: e6048da

## 1. Ringkasan

Panitia memilih gambar karya. CNN menyarankan kategori (fotografi, ilustrasi, poster), dan LLM menyusun draf deskripsi dari fakta singkat panitia. Panitia meninjau dan boleh mengubah keduanya. Gambar dan metadata final diunggah ke IPFS lewat backend, lalu panitia menandatangani transaksi di MetaMask. Kontrak ERC-721 menerbitkan tiket dengan kuota per zona. Petugas melakukan check-in, dan check-in kedua pada tiket yang sama ditolak.

```
Pilih karya -> saran CNN + draf LLM -> tinjauan panitia -> IPFS (CID)
-> tanda tangan MetaMask -> kontrak menerbitkan tiket -> peserta melihat tiket
-> petugas check-in -> check-in kedua ditolak
```

Prinsip: AI hanya memberi **saran**. Kewenangan (peran, kuota, sekali pakai) ditegakkan oleh **kontrak**, bukan oleh hasil AI atau tombol di UI. Tampilan "Tiket saya" menampilkan dan memverifikasi aset milik akun yang tersambung. Galeri publik seluruh tiket tidak dikerjakan (lihat laporan, bagian 1.4 dan 6.4).

## 2. Fitur

| Bagian     | Fitur                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------- |
| Kontrak    | ERC-721 dengan `AccessControl` (peran panitia dan petugas), zona berkuota, check-in sekali pakai, event       |
| Test       | 19 automated test, coverage 100% pada `TiketPameran.sol`                                                      |
| AI         | CNN MobileNetV2 (transfer learning) dan pembanding SVM pada split yang sama; evaluasi test 45 gambar          |
| LLM        | Draf deskripsi (Gemini, dengan templat sebagai cadangan) dan penanda bantuan AI di metadata                   |
| Web3       | MetaMask dan Ethers.js, penanganan jaringan salah, penolakan wallet, dan status transaksi                     |
| IPFS       | Gambar dan metadata diunggah ke Pinata lewat backend; metadata menyimpan kategori, pembuat, dan `ai_assisted` |
| Deployment | Hardhat lokal (chain ID 31337) dan Sepolia (chain ID 11155111), dengan konfigurasi per jaringan               |

## 3. Hasil ringkas

- CNN: accuracy 66,7% dan macro-F1 0,643 pada 45 gambar test. SVM: accuracy 46,7% dan macro-F1 0,459. Interval kepercayaan keduanya tumpang tindih, jadi keunggulan CNN belum pasti.
- Uji LLM: 10 skenario lulus (10/10).
- Uji alur terpadu: 6 skenario dijalankan di jaringan lokal. Skenario 6 berstatus sebagian (deteksi berkas diganti belum diuji).
- Sepolia: deploy, penerbitan tiket, check-in, dan penolakan check-in kedua terbukti.
- Uji penggunaan oleh 3 pengguna belum dilaksanakan.

Rincian, keterbatasan, dan bukti ada di laporan.

## 4. Struktur folder

```
polnes-berunjuk-karya/
  contracts/   Kontrak Solidity (TiketPameran.sol)
  test/        Automated test Hardhat
  scripts/     Script deploy
  frontend/    Halaman web (index.html, app.js, config.localhost.js, config.sepolia.js)
  ai/          Manifest, skrip split, pelatihan CNN, baseline SVM, pemeriksa dataset
  backend/     API FastAPI: /health, /predict, /describe, /pin; skrip uji_llm.py
  docs/        Konteks proyek, spesifikasi metadata, bukti deployment (deployment-sepolia.json)
  laporan/     Log kontribusi dan bahan laporan
```

Tidak termasuk di repositori: `.env`, kunci, `node_modules`, dataset gambar (berlisensi), dan model `.keras`.

## 5. Versi tool

| Tool                | Versi                                               |
| ------------------- | --------------------------------------------------- |
| Node.js             | v24.20.0                                            |
| Python              | 3.12.10 (lingkungan `backend/.venv312`)             |
| TensorFlow          | 2.21.0                                              |
| FastAPI dan Uvicorn | 0.165.0 dan 0.55.0                                  |
| google-genai        | 3.6.1                                               |
| Solidity            | ^0.8.20, OpenZeppelin Contracts 5.0.2, Hardhat 2    |
| Ethers.js           | 6.13.4 (dimuat dari CDN pada `frontend/index.html`) |
| Model LLM           | gemini-3.5-flash                                    |

Dependensi Node terkunci pada `package-lock.json`. Dependensi backend ada di `backend/requirements.txt`.

## 6. Instalasi

Prasyarat: Node.js LTS, Git, Python, dan MetaMask dengan **wallet latihan terpisah** dari wallet pribadi.

```powershell
git clone https://github.com/thirtyfp-cyber/polnes-berunjuk-karya.git
cd polnes-berunjuk-karya
npm install
npx hardhat test
```

Hasil yang diharapkan: **19 passing**. Untuk coverage: `npx hardhat coverage`.

Backend:

```powershell
py -3.12 -m venv backend\.venv312
backend\.venv312\Scripts\activate
pip install -r backend\requirements.txt
copy .env.example .env
```

Isi `.env` dengan kunci milik sendiri. Berkas `.env` tidak pernah di-commit. Variabel yang dibutuhkan (hanya nama): `PINATA_JWT`, `GEMINI_API_KEY`, `SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, `PETUGAS_ADDRESS`.

Model CNN (`model_final.keras`) tidak ada di repositori. Unduh dari folder Drive `polnes_ai/hasil_final` (tautan di bagian 11) dan simpan di `ai/hasil_final/model_final.keras`, yaitu jalur bawaan yang dibaca `backend/ai_router.py` (dapat diganti lewat variabel lingkungan, lihat baris 30 sampai 34 berkas itu). Tanpa model, `/predict` menjawab bahwa model belum tersedia.

## 7. Menjalankan secara lokal

Gunakan tiga jendela terminal di folder proyek.

**Terminal 1** (node lokal, biarkan berjalan):

```powershell
npx hardhat node
```

**Terminal 2** (deploy dan web):

```powershell
npx hardhat run scripts/deploy.js --network localhost
npx serve frontend
```

Script deploy menulis konfigurasi alamat dan ABI untuk jaringan yang dipakai (`frontend/config.localhost.js`) dan membuat tiga zona contoh berkuota 5.

**Terminal 3** (backend, dijalankan dari dalam folder `backend`):

```powershell
cd backend
.venv312\Scripts\activate
uvicorn main:app --reload --port 8000
```

Pemeriksaan cepat: buka `http://localhost:8000/health` di browser.

Frontend memanggil backend di `http://localhost:8000`. Tanpa backend, saran CNN, draf deskripsi, dan unggah IPFS tidak berjalan, tetapi penerbitan dan check-in tetap jalan lewat MetaMask.

Pengaturan MetaMask untuk mode lokal:

| Isian           | Nilai                   |
| --------------- | ----------------------- |
| Network name    | Hardhat Lokal           |
| RPC URL         | `http://127.0.0.1:8545` |
| Chain ID        | `31337`                 |
| Currency symbol | ETH                     |

Akun latihan dari node lokal:

| Akun              | Peran             |
| ----------------- | ----------------- |
| Account #0        | Panitia dan admin |
| Account #1        | Petugas check-in  |
| Account #2 dan #3 | Peserta           |

Setiap node lokal dimulai dari nol. Setelah node dijalankan ulang, di MetaMask pilih **Settings, Advanced, Clear activity tab data**, lalu deploy ulang.

> Private key akun Hardhat bersifat **publik**. Pakai hanya di jaringan lokal, jangan pernah di Sepolia atau jaringan sungguhan.

## 8. Mode Sepolia

Frontend memilih konfigurasi berdasarkan jaringan yang aktif di MetaMask, sehingga mode lokal dan Sepolia tidak saling memakai alamat kontrak. Untuk Sepolia:

1. Pakai wallet Sepolia latihan yang berbeda dari wallet pribadi, lalu isi dari faucet.
2. Isi `SEPOLIA_RPC_URL`, `DEPLOYER_PRIVATE_KEY`, dan `PETUGAS_ADDRESS` di `.env` (jangan di-commit).
3. Deploy: `npx hardhat run scripts/deploy.js --network sepolia` (nama jaringan sesuai `hardhat.config.js`).
4. Pilih jaringan Sepolia di MetaMask, lalu buka frontend.

## 9. Pengujian

```powershell
npx hardhat test
npx hardhat coverage
```

Status: 19 test lulus, coverage 100% pada `TiketPameran.sol`. Coverage tidak membuktikan kontrak bebas celah. Keamanan dianalisis terpisah di laporan (bagian 4.3 dan Lampiran F). Uji LLM dijalankan dengan `backend/uji_llm.py`.

## 10. Format data

Respons `POST /predict` (menerima satu gambar, field `file`):

```json
{
  "kategori": "poster",
  "confidence": 0.7053,
  "probabilitas": { "fotografi": 0.0, "ilustrasi": 0.0, "poster": 0.0 },
  "model_versi": "mobilenetv2-final-seed42",
  "waktu_inferensi_ms": 0.0
}
```

Nilai di atas adalah contoh bentuk. Draf deskripsi diminta terpisah lewat `POST /describe`, yang mengembalikan `deskripsi`, `model_versi`, `sumber`, dan `catatan_tinjauan`.

Metadata tiket di IPFS:

```json
{
  "name": "Judul karya",
  "description": "Deskripsi final yang sudah ditinjau panitia",
  "image": "ipfs://CID_GAMBAR",
  "category": "poster",
  "creator": "pembuat atau sumber izin",
  "ai_assisted": true,
  "metadata_version": "1.0"
}
```

Data pribadi (NIM, nama peserta) **tidak boleh** masuk ke blockchain atau IPFS. Berkas di IPFS publik tidak menjadi privat karena tombol UI dibatasi.

## 11. Tautan bukti

| Isi                        | Tautan                                                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Folder pengumpulan (Drive) | https://drive.google.com/drive/folders/1M-v5-gMaQAYgtHx_ALabOdVjUwT01d8e?usp=sharing                                                |
| Model dan hasil AI         | https://drive.google.com/drive/folders/1StoSDb9aBP6nHwCFJee-CoXuFgoqjb0N?usp=sharing                                                |
| Laporan (PDF dan Word)     | https://docs.google.com/document/d/1Oi1DOX_zOVGHvRfv3xvmXijsSEJuKOvB/edit?usp=sharing&ouid=110881422119583419423&rtpof=true&sd=true |
| Video demo                 | https://drive.google.com/file/d/13621RgC21Hc_zdPHtE56kR7pZBLMEIUG/view?usp=sharing                                                  |
| Slide                      | https://docs.google.com/presentation/d/11N_dSQlDUeJKJm0x6V0YJ_KNp0uIIDEMLtPrGmO7WKw/edit?usp=sharing                                |
| Daftar issue               | https://github.com/thirtyfp-cyber/polnes-berunjuk-karya/issues                                                                      |

Tautan GitHub bukan pengganti folder pengumpulan.

## 12. Bukti deployment (Sepolia)

| Isian                           | Nilai                                                         |
| ------------------------------- | ------------------------------------------------------------- |
| Jaringan                        | Sepolia, chain ID 11155111                                    |
| Alamat kontrak                  | `0x27e0782AcF17e7D0609D50C44748EEc2b9b2364A`                  |
| Transaksi deploy                | blok 12165012; hash lengkap di `docs/deployment-sepolia.json` |
| gasUsed deploy                  | 21.951.989                                                    |
| gasUsed penerbitan tiket (mint) | 916.200 (tiket #1) dan 720.360 (tiket #2, aplikasi final)     |
| gasUsed check-in                | 132.565                                                       |
| gasUsed transfer                | 55.683 (Hardhat lokal; belum diukur di Sepolia)               |

Hash, blok, dan CID transaksi alur akhir (tiket #2) ada di laporan, Lampiran D.

## 13. Kontribusi

Pembagian kerja yang tercatat dari riwayat Git ada di `laporan/log_kontribusi.md` dan Lampiran B laporan. Pelatihan CNN, pengumpulan dataset, kontrak, test, frontend, dan integrasi backend dikerjakan oleh Fauzan; draf awal split dan SVM oleh Rifki; kerangka awal backend oleh Sahwa. Tidak ada kontribusi Idan yang tercatat di Git. Isi tabel ini harus sama dengan log kontribusi.

## 14. Bantuan AI dan integritas akademik

Asisten AI Claude dipakai secara luas sebagai alat bantu pengembangan dan penulisan, dan fitur deskripsi otomatis memakai Gemini API sebagai komponen sistem. Rinciannya ada di laporan, Lampiran C. Setiap anggota bertanggung jawab atas kode dan isi laporan, dan hasil test, coverage, receipt, serta status deployment tidak direkayasa.

## 15. Referensi

- ERC-721: https://eips.ethereum.org/EIPS/eip-721
- OpenZeppelin Contracts: https://docs.openzeppelin.com/contracts
- Hardhat: https://hardhat.org
- Ethers.js: https://docs.ethers.org
- IPFS: https://docs.ipfs.tech
