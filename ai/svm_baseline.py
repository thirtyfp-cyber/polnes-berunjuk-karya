import os
import cv2
import pandas as pd
import numpy as np
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, f1_score, classification_report, confusion_matrix

# Fungsi untuk mengekstrak fitur Histogram Warna
def extract_color_histogram(image_path, bins=(8, 8, 8)):
    image = cv2.imread(image_path)
    if image is None:
        return None
    
    # Ubah ke ruang warna HSV agar lebih representatif untuk klasifikasi
    hsv_image = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    
    # Hitung histogram 3D dan ratakan (flatten) menjadi array 1D
    hist = cv2.calcHist([hsv_image], [0, 1, 2], None, bins, [0, 180, 0, 256, 0, 256])
    cv2.normalize(hist, hist)
    return hist.flatten()

def main():
    print("Membaca manifest...")
    df = pd.read_csv('manifest.csv')
    
    # Sesuaikan dengan nama folder tempat Anda menyimpan gambar secara lokal
    # Ingat: folder ini tidak boleh di-commit ke Git!
    IMAGE_DIR = 'dataset_lokal/' 
    
    X_train, y_train = [], []
    X_test, y_test = [], []
    
    print("Mengekstrak fitur histogram warna...")
    for index, row in df.iterrows():
        img_path = os.path.join(IMAGE_DIR, row['nama_file'])
        
        # Ekstrak fitur
        features = extract_color_histogram(img_path)
        if features is None:
            print(f"Peringatan: Gambar {row['nama_file']} tidak ditemukan atau rusak.")
            continue
            
        # Pisahkan berdasarkan kolom 'split' dari manifest
        if row['split'] == 'train':
            X_train.append(features)
            y_train.append(row['kelas'])
        elif row['split'] == 'test':
            X_test.append(features)
            y_test.append(row['kelas'])

    # Konversi ke array numpy
    X_train, y_train = np.array(X_train), np.array(y_train)
    X_test, y_test = np.array(X_test), np.array(y_test)
    
    if len(X_train) == 0 or len(X_test) == 0:
        print("Data train atau test kosong. Pastikan gambar ada di folder dan manifest terisi.")
        return

    print("Melatih model SVM Baseline...")
    # Menggunakan kernel linier atau rbf (bisa diubah saat eksperimen nanti)
    svm_model = SVC(kernel='linear', random_state=42)
    svm_model.fit(X_train, y_train)
    
    print("Mengevaluasi model pada set Test...")
    y_pred = svm_model.predict(X_test)
    
    # Menampilkan metrik evaluasi yang diwajibkan
    print("\n--- HASIL EVALUASI SVM ---")
    print(f"Accuracy: {accuracy_score(y_test, y_pred):.4f}")
    print(f"Macro-F1: {f1_score(y_test, y_pred, average='macro'):.4f}")
    
    print("\nLaporan Lengkap (Precision & Recall):")
    print(classification_report(y_test, y_pred))
    
    print("Confusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

if __name__ == "__main__":
    main()