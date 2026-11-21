# Catatan AI: percobaan 1 (dataset belum final)

Tanggal: [17 november 2026]
Data: 96 gambar (fotografi 36, ilustrasi 30, poster 30), split per grup.
Split: train 48, val 16, test 32. Seed 42.
Model: MobileNetV2 transfer learning, input 224, dua konfigurasi.

|                              | Frozen   | Finetune |
| ---------------------------- | -------- | -------- |
| Val accuracy                 | 0,938    | 1,000    |
| Test accuracy                | 0,781    | 0,812    |
| Test macro-F1                | 0,788    | 0,817    |
| Waktu per gambar (CPU Colab) | 245,6 ms | 274,4 ms |

Catatan: selisih frozen dan finetune di test hanya satu gambar (26 vs 25 benar),
belum cukup untuk menyimpulkan.

Kesalahan finetune (6 dari 32): 3 ilustrasi ditebak fotografi (ilustrasi_013, 014, 016),
3 fotografi ditebak ilustrasi (fotografi_028, 034, 035).
Dua kesalahan berasal dari satu pembuat (betidraws).
Hipotesis (belum diuji): ilustrasi bergaya realistis menyerupai foto, foto dengan teks
dan bentuk grafis menyerupai ilustrasi.

Keterbatasan percobaan ini:

- 26 dari 30 poster berasal dari Pinterest dan belum diganti.
- 23 baris lisensi belum lengkap.
- Poster 10/10 benar perlu dicek ulang setelah sumber lebih beragam.
- Val hanya 16 gambar, hasilnya mudah berubah.
