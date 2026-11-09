const cfg = window.APP_CONFIG;
let provider, signer, contract, account;
const $ = (id) => document.getElementById(id);

function setStatus(msg, type) {
  const s = $("status");
  s.textContent = msg;
  s.className = type || "";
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
    setStatus(
      `${labelSukses} (blok ${receipt.blockNumber}, gasUsed ${receipt.gasUsed})`,
      "ok",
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
    $("akun").textContent = account;
    $("jaringan").textContent = "chainId " + net.chainId;

    if (Number(net.chainId) !== cfg.chainId) {
      $("app").hidden = true;
      setStatus(
        `Jaringan salah. Pindah ke chainId ${cfg.chainId} di MetaMask.`,
        "err",
      );
      return;
    }
    contract = new ethers.Contract(cfg.address, cfg.abi.abi, signer);
    $("app").hidden = false;
    setStatus("Terhubung.", "ok");
    await muatData();
  } catch (e) {
    setStatus("Gagal terhubung: " + pesanError(e), "err");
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
  const logs = await contract.queryFilter(
    contract.filters.TicketIssued(null, null, account),
  );
  let jumlah = 0;
  const GATEWAY = "https://gateway.pinata.cloud/ipfs/";
  const keHttp = (u) => (u.startsWith("ipfs://") ? GATEWAY + u.slice(7) : u);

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

const BACKEND = "http://localhost:8000";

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
      category: "belum diklasifikasi",
      ai_assisted: false,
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

$("btnUnggah").onclick = unggahKeIpfs;

$("btnConnect").onclick = connect;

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
