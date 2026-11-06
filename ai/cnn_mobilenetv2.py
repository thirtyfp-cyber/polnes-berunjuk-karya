import os
import time
import numpy as np
import pandas as pd
import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score, f1_score

def main():
    print("Membaca manifest.csv...")
    df = pd.read_csv('manifest.csv')
    
    # Memisahkan data train dan test sesuai aturan manifest
    train_df = df[df['split'] == 'train'].copy()
    test_df = df[df['split'] == 'test'].copy()
    
    # Memastikan path gambar benar (tambahkan nama folder dataset)
    IMAGE_DIR = 'dataset_lokal/'
    train_df['path_lengkap'] = train_df['nama_file'].apply(lambda x: os.path.join(IMAGE_DIR, x))
    test_df['path_lengkap'] = test_df['nama_file'].apply(lambda x: os.path.join(IMAGE_DIR, x))

    if train_df.empty or test_df.empty:
        print("Data train atau test kosong. Harap kumpulkan dataset terlebih dahulu.")
        return

    # Aturan Proyek: Augmentasi HANYA pada train set, normalisasi pada keduanya
    print("Menyiapkan pemroses gambar (Generator)...")
    train_datagen = ImageDataGenerator(
        rescale=1./255,          # Normalisasi
        rotation_range=20,       # Augmentasi rotasi
        width_shift_range=0.2,   # Augmentasi geser horizontal
        height_shift_range=0.2,  # Augmentasi geser vertikal
        horizontal_flip=True     # Augmentasi balik cermin
    )

    # Test set TIDAK BOLEH di-augmentasi, hanya dinormalisasi
    test_datagen = ImageDataGenerator(rescale=1./255)

    # Load data dari DataFrame
    IMG_SIZE = (224, 224)
    BATCH_SIZE = 32

    train_generator = train_datagen.flow_from_dataframe(
        dataframe=train_df,
        x_col='path_lengkap',
        y_col='kelas',
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical'
    )

    test_generator = test_datagen.flow_from_dataframe(
        dataframe=test_df,
        x_col='path_lengkap',
        y_col='kelas',
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        shuffle=False # Jangan diacak untuk keperluan evaluasi metrik
    )

    # Membangun Model MobileNetV2 (Transfer Learning)
    print("Membangun arsitektur model...")
    base_model = MobileNetV2(weights='imagenet', include_top=False, input_shape=(224, 224, 3))
    
    # Eksperimen 1: Bekukan (freeze) layer bawaan agar tidak ikut terlatih ulang dari awal
    base_model.trainable = False 

    # Tambahkan layer klasifikasi khusus untuk 3 kelas proyek ini
    x = base_model.output
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.2)(x) # Mencegah overfitting
    predictions = Dense(3, activation='softmax')(x) # 3 Kelas: ilustrasi, fotografi, poster_desain

    model = Model(inputs=base_model.input, outputs=predictions)
    model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])

    # Pelatihan Model (contoh 5 epoch, bisa ditambah nanti saat data sudah lengkap)
    print("Memulai pelatihan model...")
    model.fit(
        train_generator,
        epochs=5,
        validation_data=test_generator
    )

    # Evaluasi Waktu dan Metrik
    print("\n--- EVALUASI MODEL ---")
    start_time = time.time()
    y_pred_probs = model.predict(test_generator)
    inference_time = time.time() - start_time
    
    y_pred = np.argmax(y_pred_probs, axis=1)
    y_true = test_generator.classes

    # Sesuai target metrik laporan: accuracy, macro-F1, precision/recall, waktu, confusion matrix
    print(f"Waktu Inferensi Test Set: {inference_time:.2f} detik")
    print(f"Accuracy: {accuracy_score(y_true, y_pred):.4f}")
    print(f"Macro-F1: {f1_score(y_true, y_pred, average='macro'):.4f}\n")
    
    print("Laporan Klasifikasi Lengkap:")
    print(classification_report(y_true, y_pred, target_names=list(test_generator.class_indices.keys())))
    
    print("Confusion Matrix:")
    print(confusion_matrix(y_true, y_pred))

    # Menyimpan model agar bisa dipakai oleh backend Sahwa (Anggota D)
    # model.save('mobilenetv2_tiket_nft.h5') 

if __name__ == "__main__":
    main()