// Frontend Polnes Berunjuk Karya. Mendukung beberapa jaringan lewat window.APP_CONFIGS
// (diisi oleh frontend/config.localhost.js dan frontend/config.sepolia.js hasil scripts/deploy.js).
const CONFIGS = window.APP_CONFIGS || {};
const BACKEND = "http://localhost:8000";
const GATEWAY = "https://gateway.pinata.cloud/ipfs/";
const NAMA_JARINGAN = { 31337: "Hardhat Lokal", 11155111: "Sepolia" };
const EXPLORER_TX = { 11155111: "https://sepolia.etherscan.io/tx/" };

let provider, signer, contract, account, cfg;
let cnnDipakai = false;
let llmDipakai = false;

const $ = (id) => document.getElementById(id);
const keHttp = (u) => (u.startsWith("ipfs://") ? GATEWAY + u.slice(7) : u);

function setStatus(msg, type, linkUrl) {
  const s = $("status");
  s.textContent = msg;
  s.className = type || "";
  if (linkUrl) {
    s.appendChild(document.createTextNode(" "));
    const a = document.createElement("a");
    a.href = linkUrl;
    a.target = "_blank";
    a.rel = "noopener";
    a.textContent = "lihat di Etherscan";
    s.appendChild(a);
  }
}

function pesanError(e) {
  console.error(e);
  if (e.code === "ACTION_REJECTED") return "Transaksi ditolak di wallet.";
  const dalam =
    (e.error && e.error.message) ||
    (e.info && e.info.error && e.info.error.message);
  return (
    e.reason || dalam || e.shortMessage || e.message || "Terjadi kesalahan."
  );
}

async function kirimTx(fn, labelSukses) {
  try {
    setStatus("Menunggu persetujuan wallet...");
    const tx = await fn();
    setStatus("Transaksi dikirim, menunggu konfirmasi...");
    const receipt = await tx.wait();
    const base = EXPLORER_TX[cfg.chainId];
    setStatus(
      `${labelSukses} (blok ${receipt.blockNumber}, gasUsed ${receipt.gasUsed})`,
      "ok",
      base ? base + receipt.hash : null,
    );
    await muatData();
  } catch (e) {
    setStatus("Gagal: " + pesanError(e), "err");
  }
}

async function connect() {
  if (!window.ethereum) {
    setStatus("MetaMask tidak ditemukan. Pasang MetaMask dulu.", "err");
    return;
  }
  try {
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    account = await signer.getAddress();
    const net = await provider.getNetwork();
    const id = Number(net.chainId);
    $("akun").textContent = account;
    $("jaringan").textContent =
      (NAMA_JARINGAN[id] || "jaringan tidak dikenal") + " (chainId " + id + ")";

    cfg = CONFIGS[id];
    if (!cfg) {
      $("app").hidden = true;
      setStatus(
        "Jaringan tidak didukung atau kontrak belum di-deploy di sini. Pilih Hardhat Lokal (31337) atau Sepolia (11155111).",
        "err",
      );
      return;
    }
    contract = new ethers.Contract(cfg.address, cfg.abi, signer);
    $("kontrak").textContent = cfg.address;
    $("app").hidden = false;
    setStatus("Terhubung ke " + (NAMA_JARINGAN[id] || id) + ".", "ok");
    await muatData();
  } catch (e) {
    setStatus("Gagal terhubung: " + pesanError(e), "err");
  }
}

// Baca log dari blok deploy. Bila penyedia RPC menolak rentang besar, baca per potongan.
async function ambilLog(filter) {
  const dari = cfg.deployBlock || 0;
  try {
    return await contract.queryFilter(filter, dari);
  } catch (e) {
    console.warn("Rentang log penuh ditolak, membaca per potongan:", e);
    const akhir = await provider.getBlockNumber();
    const hasil = [];
    for (let a = dari; a <= akhir; a += 2000) {
      const b = Math.min(a + 1999, akhir);
      hasil.push(...(await contract.queryFilter(filter, a, b)));
    }
    return hasil;
  }
}

async function muatData() {
  const isPanitia = await contract.hasRole(
    await contract.PANITIA_ROLE(),
    account,
  );
  const isPetugas = await contract.hasRole(
    await contract.PETUGAS_ROLE(),
    account,
  );
  $("peran").textContent =
    [isPanitia && "Panitia", isPetugas && "Petugas"]
      .filter(Boolean)
      .join(", ") || "Peserta";
  $("panelPanitia").hidden = !isPanitia;
  $("panelPetugas").hidden = !isPetugas;

  // Daftar zona
  const n = Number(await contract.eventCount());
  const zona = $("zona");
  zona.replaceChildren();
  for (let i = 1; i <= n; i++) {
    const e = await contract.events_(i);
    const sisa = e.quota - e.issued;
    const div = document.createElement("div");
    div.className = "kartu";
    div.textContent =
      `ID ${i}: ${e.name} | terbit ${e.issued} dari ${e.quota} | ` +
      (sisa > 0n ? `sisa ${sisa}` : "KUOTA HABIS");
    zona.appendChild(div);
  }

  // Tiket milik akun ini
  const daftar = $("tiketSaya");
  daftar.replaceChildren();
  let logs = [];
  try {
    logs = await ambilLog(contract.filters.TicketIssued(null, null, account));
  } catch (e) {
    console.error(e);
    daftar.textContent = "Gagal membaca riwayat tiket: " + pesanError(e);
    return;
  }
  let jumlah = 0;

  for (const log of logs) {
    const tokenId = log.args[0];
    const pemilik = await contract.ownerOf(tokenId);
    if (pemilik.toLowerCase() !== account.toLowerCase()) continue;
    const dipakai = await contract.used(tokenId);
    const uri = await contract.tokenURI(tokenId);

    let meta = null;
    try {
      const r = await fetch(keHttp(uri));
      meta = await r.json();
    } catch (e) {
      console.error("Gagal memuat metadata:", uri, e);
      meta = null;
    }

    const div = document.createElement("div");
    div.className = "kartu";

    if (meta && meta.image) {
      const img = document.createElement("img");
      img.src = keHttp(meta.image);
      img.alt = meta.name || "Poster tiket";
      img.style.maxWidth = "160px";
      img.style.borderRadius = "8px";
      img.style.display = "block";
      div.appendChild(img);
    }

    const judul = document.createElement("div");
    judul.textContent = `Tiket #${tokenId} | ${
      meta && meta.name ? meta.name : "(metadata belum termuat)"
    }`;
    div.appendChild(judul);

    const info = document.createElement("div");
    info.className = "kecil";
    info.textContent =
      `Zona ${log.args[1]} | ` +
      (dipakai ? "SUDAH DIPAKAI" : "belum dipakai") +
      ` | ${uri}`;
    div.appendChild(info);

    daftar.appendChild(div);
    jumlah++;
  }
  if (jumlah === 0) daftar.textContent = "Belum ada tiket.";
}

async function mintaSaranAi() {
  const berkas = $("berkasPoster").files[0];
  if (!berkas) {
    setStatus("Pilih gambar poster dulu sebelum meminta saran AI.", "err");
    return;
  }
  try {
    setStatus("Meminta saran kategori dari model CNN...");
    $("hasilAi").textContent = "Memproses gambar...";
    const fd = new FormData();
    fd.append("file", berkas);
    const r = await fetch(BACKEND + "/predict", { method: "POST", body: fd });
    const d = await r.json();
    if (!r.ok) throw new Error(d.detail || "Prediksi AI gagal.");

    const persen = (d.confidence * 100).toFixed(2);
    $(
      "hasilAi",
    ).textContent = `Saran CNN: ${d.kategori} (confidence ${persen}%, model ${d.model_versi})`;
    $("kategoriKarya").value = d.kategori;
    cnnDipakai = true;
    setStatus(
      `Saran kategori: ${d.kategori} (${persen}%). Silakan tinjau atau ubah kategori jika perlu.`,
      "ok",
    );
  } catch (e) {
    $("hasilAi").textContent =
      "Saran kategori gagal dimuat. Silakan pilih kategori manual.";
    setStatus("Gagal meminta saran kategori: " + (e.message || e), "err");
  }
}

async function mintaSaranDeskripsi() {
  const judul = $("namaKarya").value.trim();
  if (!judul) {
    setStatus(
      "Isi judul karya dulu sebelum meminta draf deskripsi LLM.",
      "err",
    );
    return;
  }
  try {
    setStatus("Menyusun draf deskripsi dari fakta panitia...");
    $("hasilLlm").textContent = "Menyusun draf deskripsi...";
    const payload = {
      judul: judul,
      kategori: $("kategoriKarya").value,
      pembuat: $("pembuatKarya").value.trim(),
      fakta: $("faktaKarya").value.trim(),
    };
    const r = await fetch(BACKEND + "/describe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.detail || "Gagal menyusun deskripsi.");

    $("deskKarya").value = d.deskripsi;
    $(
      "hasilLlm",
    ).textContent = `Sumber: ${d.model_versi} | ${d.catatan_tinjauan}`;
    llmDipakai = d.sumber === "gemini";
    setStatus(
      "Draf deskripsi terisi. Panitia wajib memeriksa fakta sebelum mengunggah ke IPFS.",
      "ok",
    );
  } catch (e) {
    $("hasilLlm").textContent =
      "Layanan LLM gagal. Silakan tulis deskripsi secara manual.";
    setStatus("Gagal menyusun draf deskripsi: " + (e.message || e), "err");
  }
}

async function unggahKeIpfs() {
  const berkas = $("berkasPoster").files[0];
  if (!berkas) {
    setStatus("Pilih gambar poster dulu.", "err");
    return;
  }
  try {
    setStatus("Mengunggah poster ke IPFS...");
    const fd = new FormData();
    fd.append("file", berkas);
    const r1 = await fetch(BACKEND + "/pin", { method: "POST", body: fd });
    const d1 = await r1.json();
    if (!r1.ok) throw new Error(d1.detail || "Unggah poster gagal.");

    setStatus("Mengunggah metadata ke IPFS...");
    const metadata = {
      name: $("namaKarya").value.trim() || "Tiket Pameran",
      description: $("deskKarya").value.trim(),
      image: "ipfs://" + d1.cid,
      category: $("kategoriKarya").value,
      creator: $("pembuatKarya").value.trim() || "Tidak disebutkan",
      ai_assisted: cnnDipakai || llmDipakai,
      metadata_version: "1.0",
    };
    const r2 = await fetch(BACKEND + "/pin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(metadata),
    });
    const d2 = await r2.json();
    if (!r2.ok) throw new Error(d2.detail || "Unggah metadata gagal.");

    $("uriTiket").value = "ipfs://" + d2.cid;
    $("hasilCid").textContent = `Poster: ${d1.cid} | Metadata: ${d2.cid}`;
    setStatus("Berhasil diunggah ke IPFS. URI tiket sudah terisi.", "ok");
  } catch (e) {
    setStatus("Gagal unggah IPFS: " + (e.message || e), "err");
  }
}

$("berkasPoster").onchange = () => {
  cnnDipakai = false;
  $("hasilAi").textContent = "";
  $("kategoriKarya").value = "belum diklasifikasi";
};

$("btnConnect").onclick = connect;
$("btnSaranAi").onclick = mintaSaranAi;
$("btnSaranDeskripsi").onclick = mintaSaranDeskripsi;
$("btnUnggah").onclick = unggahKeIpfs;

$("btnBuatZona").onclick = () => {
  const nama = $("namaZona").value.trim();
  const kuota = $("kuotaZona").value;
  kirimTx(() => contract.createEvent(nama, kuota || 0), "Zona dibuat");
};

$("btnTerbit").onclick = () => {
  const penerima = $("penerima").value.trim();
  if (!ethers.isAddress(penerima)) {
    setStatus("Alamat penerima tidak valid.", "err");
    return;
  }
  kirimTx(
    () =>
      contract.issueTicket(
        penerima,
        $("idZona").value || 0,
        $("uriTiket").value,
      ),
    "Tiket diterbitkan",
  );
};

$("btnCheckin").onclick = () => {
  kirimTx(
    () => contract.checkIn($("idCheckin").value || 0),
    "Check-in berhasil",
  );
};

if (window.ethereum) {
  window.ethereum.on("accountsChanged", () => location.reload());
  window.ethereum.on("chainChanged", () => location.reload());
}
