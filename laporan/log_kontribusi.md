<<<<<<< HEAD
# Log Kontribusi (disusun ulang)

Dokumen ini **disusun ulang pada 23 November 2026** dari riwayat Git dan konfirmasi anggota. Log tidak dicatat selama pengerjaan. Baris bertanda **[Git]** punya bukti commit. Baris bertanda **[Konfirmasi]** hanya berdasarkan keterangan anggota dan tidak punya bukti commit.

## Pemetaan akun

| Anggota | Nama di Git                          | Akun GitHub     | Jumlah commit (`git shortlog -sne`)                                     |
| ------- | ------------------------------------ | --------------- | ----------------------------------------------------------------------- |
| Fauzan  | Mubarak (hamizanthirtyfps@gmail.com) | thirtyfp-cyber  | 19 commit non-merge (`git log --no-merges`); `git shortlog` mencatat 21 |
| Rifki   | rfkriyandi (rfkriyadi@gmail.com)     | rfkriyandi      | 3                                                                       |
| Sahwa   | sahwa (sanatiyah@gmail.com)          | sahwaghaida     | 1                                                                       |
| Idan    | tidak ditemukan                      | tidak ditemukan | 0                                                                       |

Semua pull request (#1 sampai #10) dimerge melalui akun thirtyfp-cyber. Merge tidak dihitung sebagai bukti penulisan kode.

## Fauzan

**[Git]**

- Inisialisasi proyek Hardhat (684fd40)
- Kontrak TiketPameran ERC-721 dengan peran, kuota, dan check-in (9c1eda0)
- 19 automated test, perbaikan pesan revert, coverage 100% (bb41805, e98cf15, f96f56a)
- README, konteks proyek, dan template manifest (6cc4773, 3e5f0a0)
- Skrip deploy dan frontend MetaMask (79bd0bd)
- Frontend: unggah poster dan metadata ke IPFS lewat backend `/pin`, tampilan gambar tiket (f4bb311, 8f89be9)
- AI: manifest dataset, skrip cek dan split, training CNN (de711e4); skrip perbaiki gambar dan catatan percobaan (888eaad); manifest dan split final (fee708e); update manifest (40de1e9); pengujian svm_baseline (f7b04b4)
- Deploy ke Sepolia: konfigurasi jaringan, skrip deploy, bukti deployment, frontend multi-jaringan (afcab13, 93eddb0)
- Integrasi endpoint CNN `/predict`, LLM Gemini `/describe`, dan UI saran AI (2c7a265)
- Skrip `uji_llm.py` (397ad49)

**[Konfirmasi]**

- Menjalankan pelatihan model CNN di Colab (keterangan Fauzan)
- Melanjutkan dan menguji baseline SVM setelah draf awal dari Rifki tanggal 4 November 2026 (keterangan Fauzan; commit f7b04b4)
- Mengumpulkan seluruh 180 gambar dataset (kolom `pengumpul` pada `ai/manifest.csv` berisi "Fauzan" untuk 180 baris)
- [ISI: kerja lain tanpa commit, misalnya uji skenario dan tangkapan layar]

## Rifki

**[Git]**

- Skrip split dataset berbasis grup dan format manifest (f615045: `ai/split_dataset.py`, `ai/manifest.csv`)
- Draf model baseline SVM (e7265a5: `ai/svm_baseline.py`)
- Penambahan folder dataset ke `.gitignore` (137c2ba)

**[Konfirmasi]**

- Membuat draf awal baseline SVM pada 4 November 2026 (keterangan Fauzan, sesuai commit e7265a5)
- [ISI oleh Rifki bila ada kerja lain. Pengumpulan gambar dan pelatihan CNN tidak dicatat atas nama Rifki: kolom `pengumpul` di manifest berisi Fauzan untuk seluruh 180 gambar.]

## Sahwa

**[Git]**

- Kerangka backend FastAPI: `/health`, `/predict` (data contoh), `/pin`, `requirements.txt` (6bc760a: `backend/main.py`)
- README dan berkas log kontribusi awal (6bc760a)

## Idan

**[Git]**

- Tidak ada commit.

**[Konfirmasi]**

- [ISI oleh Idan bila ada kerja non-Git beserta buktinya. Kalau tidak ada, biarkan kosong.]
=======
## Pemetaan akun

| Anggota | Nama di Git                          | Akun GitHub     | Jumlah commit (`git shortlog -sne`)                                     |
| ------- | ------------------------------------ | --------------- | ----------------------------------------------------------------------- |
| Fauzan  | Mubarak (hamizanthirtyfps@gmail.com) | thirtyfp-cyber  | 19 commit non-merge (`git log --no-merges`); `git shortlog` mencatat 21 |
| Rifki   | rfkriyandi (rfkriyadi@gmail.com)     | rfkriyandi      | 3                                                                       |
| Sahwa   | sahwa (sanatiyah@gmail.com)          | sahwaghaida     | 1                                                                       |
| Idan    | tidak ditemukan                      | tidak ditemukan | 0                                                                       |

Semua pull request (#1 sampai #10) dimerge melalui akun thirtyfp-cyber. Merge tidak dihitung sebagai bukti penulisan kode.

## Fauzan

**[Git]**

- Inisialisasi proyek Hardhat (684fd40)
- Kontrak TiketPameran ERC-721 dengan peran, kuota, dan check-in (9c1eda0)
- 19 automated test, perbaikan pesan revert, coverage 100% (bb41805, e98cf15, f96f56a)
- README, konteks proyek, dan template manifest (6cc4773, 3e5f0a0)
- Skrip deploy dan frontend MetaMask (79bd0bd)
- Frontend: unggah poster dan metadata ke IPFS lewat backend `/pin`, tampilan gambar tiket (f4bb311, 8f89be9)
- AI: manifest dataset, skrip cek dan split, training CNN (de711e4); skrip perbaiki gambar dan catatan percobaan (888eaad); manifest dan split final (fee708e); update manifest (40de1e9); pengujian svm_baseline (f7b04b4)
- Deploy ke Sepolia: konfigurasi jaringan, skrip deploy, bukti deployment, frontend multi-jaringan (afcab13, 93eddb0)
- Integrasi endpoint CNN `/predict`, LLM Gemini `/describe`, dan UI saran AI (2c7a265)
- Skrip `uji_llm.py` (397ad49)

**[Konfirmasi]**

- Menjalankan pelatihan model CNN di Colab (keterangan Fauzan)
- Melanjutkan dan menguji baseline SVM setelah draf awal dari Rifki tanggal 4 November 2026 (keterangan Fauzan; commit f7b04b4)
- Mengumpulkan seluruh 180 gambar dataset (kolom `pengumpul` pada `ai/manifest.csv` berisi "Fauzan" untuk 180 baris)
- [ISI: kerja lain tanpa commit, misalnya uji skenario dan tangkapan layar]

## Rifki

**[Git]**

- Skrip split dataset berbasis grup dan format manifest (f615045: `ai/split_dataset.py`, `ai/manifest.csv`)
- Draf model baseline SVM (e7265a5: `ai/svm_baseline.py`)
- Penambahan folder dataset ke `.gitignore` (137c2ba)

**[Konfirmasi]**

- Membuat draf awal baseline SVM pada 4 November 2026 (keterangan Fauzan, sesuai commit e7265a5)
- [ISI oleh Rifki bila ada kerja lain. Pengumpulan gambar dan pelatihan CNN tidak dicatat atas nama Rifki: kolom `pengumpul` di manifest berisi Fauzan untuk seluruh 180 gambar.]

## Sahwa

**[Git]**

- Kerangka backend FastAPI: `/health`, `/predict` (data contoh), `/pin`, `requirements.txt` (6bc760a: `backend/main.py`)
- README dan berkas log kontribusi awal (6bc760a)

## Idan

**[Git]**

- Tidak ada commit.

**[Konfirmasi]**

- [ISI oleh Idan bila ada kerja non-Git beserta buktinya. Kalau tidak ada, biarkan kosong.]
>>>>>>> sepolia-deploy
