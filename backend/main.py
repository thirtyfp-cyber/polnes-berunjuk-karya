"""
Backend Polnes Berunjuk Karya (area D: Sahwa).

Endpoint:
  GET  /health   -> cek layanan hidup
  POST /predict  -> terima gambar, kembalikan kategori + deskripsi (SAAT INI DATA CONTOH)
  POST /pin      -> terima berkas atau JSON, teruskan ke Pinata, kembalikan CID

Jalankan (dari folder backend/):
  uvicorn main:app --reload --port 8000
"""
import hashlib
import io
import os
from pathlib import Path

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from ai_router import router as ai_router
from llm_router import router as llm_router

# Baca .env di root repo, lalu .env di folder backend (kalau ada).
# Rahasia hanya dari .env lokal, tidak pernah ditulis di kode.
load_dotenv(Path(__file__).resolve().parent.parent / ".env")
load_dotenv(Path(__file__).resolve().parent / ".env")

MAKS_UKURAN = 10 * 1024 * 1024  # 10 MB
PINATA_FILE_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS"
PINATA_JSON_URL = "https://api.pinata.cloud/pinning/pinJSONToIPFS"

# Tiga zona/kelas. Nama kelas harus sama dengan label di ai/manifest.csv (cocokkan dengan C).
KELAS = ["ilustrasi", "fotografi", "poster_desain"]

app = FastAPI(title="Polnes Berunjuk Karya - Backend", version="0.1.0")
app.include_router(ai_router)
app = FastAPI(title="Polnes Berunjuk Karya - Backend", version="0.1.0")
app.include_router(ai_router)
app.include_router(llm_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/predict-contoh")
async def predict(file: UploadFile = File(...)):
    """Respons mengikuti format di KONTEKS_PROYEK bagian 5.

    CATATAN: model CNN belum ada. Hasil di bawah adalah DATA CONTOH
    (ditentukan dari hash berkas agar konsisten), bukan hasil inferensi.
    Ditandai lewat model_versi dan awalan deskripsi.
    """
    data = await file.read()

    if len(data) == 0:
        raise HTTPException(status_code=400, detail="Berkas kosong.")
    if len(data) > MAKS_UKURAN:
        raise HTTPException(status_code=413, detail="Berkas lebih dari 10 MB.")

    # Skenario "berkas rusak": pastikan benar-benar gambar yang valid.
    try:
        Image.open(io.BytesIO(data)).verify()
    except Exception:
        raise HTTPException(status_code=400, detail="Berkas bukan gambar yang valid atau rusak.")

    h = int(hashlib.sha256(data).hexdigest(), 16)
    kategori = KELAS[h % len(KELAS)]
    confidence = round(0.80 + (h % 15) / 100, 2)

    return {
        "kategori": kategori,
        "confidence": confidence,
        "deskripsi": f"[DATA CONTOH - bukan hasil model] Draf deskripsi karya kategori {kategori}. "
                     "Panitia wajib meninjau dan memeriksa fakta sebelum dipublikasikan.",
        "model_versi": "data-contoh",
    }


@app.post("/pin")
async def pin(request: Request):
    """Terima berkas (multipart, field 'file') ATAU JSON metadata, pin ke Pinata."""
    ctype = request.headers.get("content-type", "")

    # 1) Validasi input dulu
    if ctype.startswith("multipart/form-data"):
        form = await request.form()
        upload = form.get("file")
        if upload is None or not hasattr(upload, "read"):
            raise HTTPException(status_code=400, detail="Field 'file' tidak ditemukan.")
        isi = await upload.read()
        if len(isi) == 0:
            raise HTTPException(status_code=400, detail="Berkas kosong.")
        if len(isi) > MAKS_UKURAN:
            raise HTTPException(status_code=413, detail="Berkas lebih dari 10 MB.")
        url = PINATA_FILE_URL
        kwargs = {"files": {"file": (upload.filename or "berkas", isi,
                                     upload.content_type or "application/octet-stream")}}
        ukuran = len(isi)
    elif ctype.startswith("application/json"):
        try:
            body = await request.json()
        except Exception:
            raise HTTPException(status_code=400, detail="JSON tidak valid.")
        if not isinstance(body, dict):
            raise HTTPException(status_code=400, detail="Metadata harus berupa objek JSON.")
        nama = str(body.get("name") or "metadata")
        url = PINATA_JSON_URL
        kwargs = {"json": {"pinataContent": body, "pinataMetadata": {"name": nama}}}
        ukuran = None
    else:
        raise HTTPException(status_code=415,
                            detail="Kirim multipart/form-data (berkas) atau application/json (metadata).")

    # 2) Cek konfigurasi. Tanpa JWT kita tidak mengarang CID.
    jwt = os.getenv("PINATA_JWT", "").strip()
    if not jwt:
        raise HTTPException(status_code=503, detail="PINATA_JWT belum diisi di .env.")

    # 3) Kirim ke Pinata
    try:
        async with httpx.AsyncClient(timeout=60) as client:
            resp = await client.post(url, headers={"Authorization": f"Bearer {jwt}"}, **kwargs)
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="Tidak bisa menghubungi Pinata (cek internet).")

    if resp.status_code != 200:
        raise HTTPException(status_code=502, detail=f"Pinata menolak permintaan (HTTP {resp.status_code}).")

    cid = resp.json().get("IpfsHash")
    if not cid:
        raise HTTPException(status_code=502, detail="Respons Pinata tidak berisi CID.")

    return {"cid": cid, "uri": f"ipfs://{cid}", "ukuran": ukuran}
