import pandas as pd
import random

def buat_split():
    # 1. Baca data manifest
    df = pd.read_csv('manifest.csv')
    
    # Kosongkan kolom split jika sebelumnya sudah ada isinya
    df['split'] = 'train' 

    # 2. Dapatkan daftar grup unik
    grup_unik = df['grup'].dropna().unique().tolist()
    
    # Acak urutan grup agar hasil split bervariasi setiap kali dieksekusi ulang
    random.seed(42) # Hapus atau ubah angka ini untuk variasi acakan lain
    random.shuffle(grup_unik)

    # 3. Hitungan target untuk test set
    test_counts = {'ilustrasi': 0, 'fotografi': 0, 'poster_desain': 0}
    test_groups = []

    # 4. Loop per grup dan alokasikan ke test set sampai target terpenuhi
    for grup in grup_unik:
        # Cek apakah kuota minimal test set sudah terpenuhi (10 per kelas, total >= 30)
        cek_kuota_kelas = all(count >= 10 for count in test_counts.values())
        cek_kuota_total = sum(test_counts.values()) >= 30
        
        if cek_kuota_kelas and cek_kuota_total:
            break # Berhenti jika syarat test set sudah lengkap
            
        gambar_grup = df[df['grup'] == grup]
        test_groups.append(grup)
        
        # Tambahkan ke penghitung kelas
        for kelas in gambar_grup['kelas']:
            if kelas in test_counts:
                test_counts[kelas] += 1

    # 5. Terapkan hasil ke DataFrame
    df.loc[df['grup'].isin(test_groups), 'split'] = 'test'

    # 6. Simpan kembali ke manifest.csv
    df.to_csv('manifest.csv', index=False)
    
    # Tampilkan ringkasan
    print("Distribusi Data (Train vs Test):")
    print(pd.crosstab(df['kelas'], df['split']))

if __name__ == "__main__":
    buat_split()