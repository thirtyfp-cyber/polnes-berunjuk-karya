# KONTEKS PROYEK (berikan ke asisten AI di awal setiap sesi)

Terakhir diperbarui: 4 November 2026 oleh [isi nama]

File ini adalah sumber kebenaran bersama untuk anggota kelompok dan asisten AI masing-masing. Jika ada keputusan baru, ubah file ini, `git push`, lalu beri tahu grup.

## 0. Cara memakai file ini

Awal sesi dengan AI, tempel seluruh isi file ini, lalu tulis:

> Aku anggota [A/B/C/D], area [folder]. Ikuti konteks di atas dan jangan mengubah keputusan final. Tugasku sekarang: [isi tugas].

Aturan untuk AI:

1. Patuhi bagian "Keputusan final" dan "Tidak dikerjakan". Jika permintaan bertentangan dengan keduanya, beri tahu pengguna, jangan diam-diam menyesuaikan.
2. Jangan mengubah file di luar folder milik pengguna kecuali diminta dan dijelaskan.
3. Jangan meminta atau menerima private key, seed phrase, API key, atau isi `.env`.
4. Jelaskan kode supaya pengguna bisa mempertanggungjawabkannya saat tanya jawab. Ada penilaian individu.
5. Jika pengguna menempelkan pesan error, baca persis, termasuk huruf besar dan kecil.
6. Jangan mengarang metrik, hasil test, receipt, atau status deployment.

## 1. Ringkasan proyek

- **Judul:** Tiket NFT Pameran Kampus dengan Klasifikasi Karya Berbasis CNN dan Deskripsi Otomatis LLM
- **Acara:** "Polnes Berunjuk Karya", acara **simulasi** (bukan acara resmi kampus)
- **Konteks:** proyek akhir terpadu mata kuliah Kecerdasan Buatan dan Teknologi Blockchain (TIM4201), D4 Teknik Informatika Multimedia, Politeknik Negeri Samarinda
- **Topik Blockchain:** nomor 4, Tiket NFT Festival atau Pameran Kampus
- **Tema AI:** mengacu pada P1 Galeri Karya Multimedia (CNN/SVM dan deskripsi LLM)
- **Penilaian:** satu produk, dua skor (AI dan Blockchain), masing-masing 80 poin kelompok dan 20 poin individu
- **Repositori:** https://github.com/thirtyfp-cyber/polnes-berunjuk-karya

Alur utama yang harus dapat didemokan:

```
Unggah karya -> inferensi CNN + deskripsi LLM -> tinjauan panitia -> metadata final dan CID IPFS
-> persetujuan MetaMask -> kontrak memvalidasi aturan -> tiket terbit -> verifikasi kepemilikan
-> check-in petugas -> check-in kedua ditolak
```

Prinsip: AI hanya memberi saran. Kontrak menolak tindakan tidak sah meskipun hasil AI tersedia. Prediksi AI tidak menentukan hak mint.

## 2. Keputusan final

| Hal | Keputusan |
|---|---|
| Standar token | ERC-721 (`ERC721URIStorage`), satu token unik per tiket |
| Kontrol akses | OpenZeppelin `AccessControl` (OpenZeppelin Contracts 5.0.2) |
| Peran | `PANITIA_ROLE`, `PETUGAS_ROLE`, peserta (pemilik token) |
| Fungsi kontrak | `createEvent(name, quota)`, `issueTicket(to, eventId, uri)`, `checkIn(tokenId)` |
| Event kontrak | `EventCreated`, `TicketIssued`, `TicketUsed` |
| Framework | Hardhat 2 (JavaScript) |
| Web3 | MetaMask dan Ethers.js 6.13.4 |
| Jaringan | Hardhat lokal (chain ID 31337) untuk pengembangan, Sepolia (chain ID 11155111) untuk bukti akhir |
| Zona dan kelas AI | Tiga: ilustrasi, fotografi, poster/desain |
| Kuota demo | Kecil (5 per zona) agar kasus "kuota habis" mudah diuji |
| Model AI utama | CNN kecil atau transfer learning (misalnya MobileNetV2), dilatih atau di-fine-tune sendiri |
| Pembanding | SVM dengan fitur histogram warna/GLCM, pada split yang sama |
| Eksperimen tambahan | Frozen vs fine-tuned, atau dua ukuran input |
| Fitur AI lanjutan | LLM menyusun draf deskripsi dari fakta panitia (dipilih satu saja) |
| Sumber gambar | Mayoritas publik berlisensi (CC0/CC BY), sebagian karya kelompok/teman dengan izin untuk test dan demo |

### Keputusan teknologi (ditetapkan, perubahan lewat issue)

| Hal | Keputusan | Alasan singkat |
|---|---|---|
| Kerangka AI | TensorFlow/Keras (Python 3.10 atau 3.11) + scikit-learn untuk SVM | API sederhana, MobileNetV2 tersedia bawaan, jalan di CPU laptop |
| Layanan pinning IPFS | Pinata (paket gratis) | Mudah dipakai, ada dashboard untuk mengecek pin |
| Cara unggah ke IPFS | Frontend memanggil `POST /pin` di backend, backend meneruskan ke Pinata | JWT Pinata tidak boleh berada di kode browser |
| LLM | Gemini API (paket gratis), nama model dicatat di log eksperimen. Jika LLM gagal, backend memakai deskripsi templat dan menandainya | Tanpa GPU dan tanpa biaya. Fallback dipakai untuk skenario "layanan AI gagal" |
| Backend | FastAPI + Uvicorn, port 8000 | Ringan, dokumentasi otomatis di `/docs` |
| Hosting backend saat demo | Lokal di laptop Sahwa (frontend 3000, backend 8000, node Hardhat 8545) | Tidak perlu server |
| Penyimpanan dataset dan model | Google Drive kelompok, bukan Git | Ukuran besar |

Port dan alamat tetap: node Hardhat `http://127.0.0.1:8545`, frontend `http://localhost:3000`, backend `http://localhost:8000`. Backend mengaktifkan CORS untuk `http://localhost:3000`.

Endpoint backend yang disepakati:

| Endpoint | Fungsi | Pemilik |
|---|---|---|
| `POST /predict` | Terima gambar, kembalikan kategori, confidence, deskripsi, model_versi | D (model dari C) |
| `POST /pin` | Terima berkas atau JSON metadata, kembalikan CID dari Pinata | D (dipakai B) |
| `GET /health` | Cek layanan hidup | D |

Rahasia hanya di file `.env` lokal masing-masing (tidak di-commit). Repo menyediakan `.env.example` tanpa nilai:

```
PINATA_JWT=
GEMINI_API_KEY=
```

## 3. Tidak dikerjakan (jangan ditambahkan)

Marketplace dan jual beli tiket, ERC-20, ERC-1155, lelang, royalti, oracle, Layer-2, aplikasi mobile, scan QR fisik, game, YOLO, audio, diffusion, NST, super-resolution. Materi itu cukup dirujuk dari praktikum jika sudah dikerjakan di kelas.

Pengayaan hanya jika fitur minimum sudah selesai: palet warna K-Means pada tampilan tiket.

## 4. Pembagian peran dan folder

| Anggota | Area | Folder |
|---|---|---|
| A: Fauzan | Blockchain inti: kontrak, test, keamanan, deploy Sepolia, gas | `contracts/`, `test/`, `scripts/` |
| B: Idan | Frontend, MetaMask, penanganan error, unggah IPFS | `frontend/` |
| C: Rifki | Dataset, manifest, split, CNN, SVM, evaluasi | `ai/` |
| D: Sahwa | Backend Python, LLM, evaluasi LLM, laporan, video, slide | `backend/`, `laporan/` |

Review silang: A mereview C, C mereview A, B mereview D, D mereview B. Tiap review dicatat di Pull Request atau log kontribusi.

## 5. Format data bersama (tidak diubah sepihak)

Respons API `POST /predict` (dari `backend/`, dipakai `frontend/`):

```json
{
  "kategori": "ilustrasi",
  "confidence": 0.91,
  "deskripsi": "Draf deskripsi dari LLM...",
  "model_versi": "mobilenetv2-ft-v1"
}
```

Sebelum model jadi, backend mengembalikan data contoh dengan format yang sama.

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

Penyimpanan data:

| Lokasi | Isi |
|---|---|
| On-chain | eventId, kuota, jumlah terbit, tokenId, pemilik, status used, tokenURI |
| IPFS | Poster, deskripsi final, kategori final, sumber dan lisensi gambar, status bantuan AI, versi metadata |
| Tidak disimpan di mana pun | NIM, nama, data pribadi peserta |

Skema `ai/manifest.csv`: `nama_file, kelas, sumber_url, pembuat, lisensi, grup, split, pengumpul, catatan`.

## 6. Batasan dari panduan dosen

Berlaku untuk seluruh anggota dan AI mereka.

**AI**

- Minimal tiga kelas, dengan manifest sumber, label, grup, dan split.
- Split per grup (pembuat, karya, atau sesi foto), bukan per gambar. Semua gambar satu grup berada di split yang sama.
- Augmentasi dilakukan **setelah** split dan hanya pada train. Normalisasi dipelajari dari train.
- Test minimal 30 gambar independen, minimal 10 per kelas. Test tidak dipakai untuk memilih model.
- Model utama harus dilatih atau di-fine-tune sendiri. API classifier siap pakai tidak cukup.
- Laporkan accuracy, macro-F1, precision/recall, confusion matrix, waktu, dan contoh kegagalan. Metrik aktual, bukan perkiraan.
- LLM: 10 skenario evaluasi, termasuk 2 multi-turn dan 2 di luar konteks. Periksa fakta terhadap data panitia.
- Hasil generatif diberi label, dan fakta diperiksa manusia.

**Blockchain**

- Kewenangan ditegakkan di kontrak, bukan hanya tombol UI.
- Minimal 12 automated test bermakna. Coverage statements dan lines di atas 80%. Laporkan functions, branches, dan bagian yang belum teruji.
- Deployment lokal, lalu bukti akhir di Sepolia: chain ID, alamat kontrak, ABI, receipt, gasUsed. Konfigurasi tanpa rahasia.
- NFT membuktikan kepemilikan token, bukan hak cipta atau keaslian isi. Berkas di IPFS publik tidak menjadi privat karena UI dibatasi.
- Pinning dibutuhkan agar berkas tetap tersedia. CID tidak menjamin ketersediaan.

**Bersama**

- Satu produk, satu repositori, satu laporan (12 sampai 16 halaman isi), satu video 5 sampai 7 menit, satu slide 8 sampai 10 halaman.
- Enam skenario uji alur: sukses lengkap, berkas rusak, layanan AI gagal, prediksi dikoreksi, transaksi ditolak atau jaringan salah, media IPFS hilang atau berubah.
- Uji penggunaan: 3 pengguna sukarela, 3 tugas.
- Kegagalan transaksi tidak boleh ditampilkan sebagai publikasi berhasil.
- Dilarang merekayasa metrik, coverage, receipt, tanggal, kontribusi, atau status deployment.
- Bantuan AI dicatat dan dinyatakan di laporan.

## 7. Aturan kerja

1. `git pull` sebelum mulai bekerja.
2. Kerja di branch sendiri, lalu Pull Request ke `main` dan direview satu anggota lain.
3. Hanya ubah folder milik sendiri, kecuali sudah disepakati di issue.
4. `git status` sebelum commit. Tidak boleh ada `.env`, private key, seed phrase, API key, `node_modules`, atau dataset besar.
5. Satu tugas, satu issue GitHub, dengan penanggung jawab dan target minggu.
6. Check-in kelompok tiap minggu: yang selesai, yang macet, rencana berikutnya.
7. Catat tiap sesi kerja di log kontribusi: tanggal, nama, pekerjaan, commit, jam aktual, review silang, bantuan AI.
8. Pesan error ditempel utuh saat meminta bantuan, termasuk huruf besar dan kecil.

## 8. Jadwal target

| Waktu | Target |
|---|---|
| M11 | Audit hasil praktikum, proposal revisi, matriks bukti |
| M12 | Split dan baseline AI, standar token, peran, aturan tema |
| M13 | Model CNN dan fitur LLM, kontrak dengan akses, IPFS, event, unit test |
| M14 | Inferensi terhubung ke UI, wallet, read/write, penanganan gagal. Alur lengkap di lokal |
| M15 | Model dibekukan, test dan coverage, gas, audit, deploy Sepolia, checkpoint demo bersama, uji penggunaan |
| M16 | Paket final, tanya jawab individu soal AI dan Blockchain |

Tanggal kalender mengikuti pengumuman dosen. Jika tertinggal, kurangi aset dan tampilan tambahan lebih dulu. Pengujian inti, pemisahan data, dan kontrol akses tidak dikorbankan.

## 9. Status terakhir

| Fase | Isi | Status |
|---|---|---|
| 0 | Persiapan alat dan repo | Selesai |
| 1 | Smart contract tiket | Selesai |
| 2 | 19 test, coverage 100% | Selesai |
| 3 | Frontend dan MetaMask | Berjalan |
| 4 | IPFS | Belum |
| 5 | Dataset dan model AI | Belum |
| 6 | LLM dan integrasi | Belum |
| 7 | Sepolia, uji alur, keamanan | Belum |
| 8 | Laporan dan pengumpulan | Belum |

Catatan terbaru: keputusan teknologi di bagian 2 sudah ditetapkan. Berikutnya: A uji skenario web dan metadata, B unggah IPFS, C skrip split dan manifest, D backend `/predict` dan `/pin` dengan data contoh.

[isi apa yang baru selesai, apa yang macet]

## 10. Daftar issue awal

| No | Tugas | Penanggung jawab | Target |
|---|---|---|---|
| 1 | Uji 8 skenario web dan simpan bukti | A | [minggu] |
| 2 | Spesifikasi metadata tiket (`docs/metadata.md`) | A | [minggu] |
| 3 | Wallet Sepolia dan faucet | A | [minggu] |
| 4 | Unggah file ke IPFS dari UI | B | [minggu] |
| 5 | Rapikan tampilan halaman | B | [minggu] |
| 6 | Aturan pelabelan dan skrip split | C | [minggu] |
| 7 | Kumpulkan dan isi manifest gambar | Semua | [minggu] |
| 8 | Backend `/predict` dengan data contoh | D | [minggu] |
| 9 | README dan log kontribusi | D | [minggu] |
