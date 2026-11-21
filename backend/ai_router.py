"""Endpoint POST /predict yang memakai model CNN hasil pelatihan (model_final.keras).

Cara memasang di backend/main.py (dua perubahan kecil):
  1. Ubah route /predict lama (data contoh) menjadi nama lain, misalnya
     @app.post("/predict-contoh"), supaya tidak bentrok.
  2. Tambahkan di bawah baris app = FastAPI(...):
         from ai_router import router as ai_router
         app.include_router(ai_router)

Berkas model TIDAK ada di repositori (*.keras diabaikan Git). Unduh model_final.keras dari
Google Drive (polnes_ai/hasil_final) dan simpan di ai/hasil_final/model_final.keras,
atau atur variabel lingkungan MODEL_PATH.

Praproses sama persis dengan notebook pelatihan: gambar diubah ke RGB, ukuran 224x224
dengan tf.image.resize (bilinear), nilai piksel tetap 0..255. Penskalaan ke [-1, 1]
(preprocess_input MobileNetV2) sudah berada DI DALAM model, jadi tidak diulang di sini.
"""
import os
import threading
import time
from pathlib import Path

from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter()

UKURAN = 224
MAKS_BYTE = 10 * 1024 * 1024
KELAS = ["fotografi", "ilustrasi", "poster"]  # urutan sorted(), sama dengan notebook
MODEL_PATH = Path(
    os.getenv(
        "MODEL_PATH",
        Path(__file__).resolve().parent.parent / "ai" / "hasil_final" / "model_final.keras",
    )
)
MODEL_VERSI = os.getenv("MODEL_VERSI", "mobilenetv2-final-seed42")

_kunci = threading.Lock()
_model = None


def _muat_model():
    global _model
    if _model is None:
        with _kunci:
            if _model is None:
                if not MODEL_PATH.exists():
                    raise HTTPException(
                        status_code=503,
                        detail=f"Model belum tersedia. Simpan model_final.keras di {MODEL_PATH}",
                    )
                import tensorflow as tf

                _model = tf.keras.models.load_model(MODEL_PATH)
    return _model


@router.get("/model/status")
def status_model():
    return {
        "berkas_ada": MODEL_PATH.exists(),
        "sudah_dimuat": _model is not None,
        "kelas": KELAS,
        "ukuran_input": UKURAN,
        "model_versi": MODEL_VERSI,
    }


@router.post("/predict")
def predict(file: UploadFile = File(...)):
    """Menerima satu gambar (multipart, field 'file') dan mengembalikan saran kategori."""
    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(status_code=415, detail="Berkas harus gambar (JPEG atau PNG).")
    data = file.file.read()
    if not data:
        raise HTTPException(status_code=400, detail="Berkas kosong.")
    if len(data) > MAKS_BYTE:
        raise HTTPException(status_code=413, detail="Berkas lebih dari 10 MB.")

    model = _muat_model()
    import tensorflow as tf

    try:
        gambar = tf.io.decode_image(data, channels=3, expand_animations=False)
    except Exception:
        raise HTTPException(status_code=400, detail="Berkas rusak atau bukan gambar yang dikenali.")

    mulai = time.perf_counter()
    gambar = tf.image.resize(gambar, (UKURAN, UKURAN))[None, ...]
    prob = model(gambar, training=False).numpy()[0]
    ms = (time.perf_counter() - mulai) * 1000

    i = int(prob.argmax())
    return {
        "kategori": KELAS[i],
        "confidence": round(float(prob[i]), 4),
        "probabilitas": {k: round(float(p), 4) for k, p in zip(KELAS, prob)},
        "deskripsi": None,  # diisi oleh fitur LLM pada langkah berikutnya
        "model_versi": MODEL_VERSI,
        "waktu_inferensi_ms": round(ms, 1),
    }
