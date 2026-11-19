// Deploy TiketPameran ke jaringan yang dipilih (--network localhost atau --network sepolia).
// Hasil: frontend/config.<jaringan>.js dan docs/deployment-<jaringan>.json (tanpa rahasia).
const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const signers = await hre.ethers.getSigners();
  const panitia = signers[0];
  const net = await hre.ethers.provider.getNetwork();
  const nama = hre.network.name; // "localhost" atau "sepolia"
  const lokal = nama === "localhost" || nama === "hardhat";

  console.log(`Jaringan: ${nama} (chainId ${net.chainId})`);
  console.log(`Deployer (panitia/admin): ${panitia.address}`);

  const Tiket = await hre.ethers.getContractFactory("TiketPameran");
  const tiket = await Tiket.deploy();
  await tiket.waitForDeployment();
  const address = await tiket.getAddress();
  const deployReceipt = await tiket.deploymentTransaction().wait();
  console.log(`Kontrak di-deploy ke: ${address}`);
  console.log(`gasUsed deploy: ${deployReceipt.gasUsed}`);

  // Petugas: akun #1 di jaringan lokal, atau PETUGAS_ADDRESS (.env) di jaringan lain
  const petugasAddr = lokal
    ? signers[1] && signers[1].address
    : process.env.PETUGAS_ADDRESS;
  let gasGrantPetugas = null;
  if (petugasAddr) {
    const rc = await (
      await tiket.grantRole(await tiket.PETUGAS_ROLE(), petugasAddr)
    ).wait();
    gasGrantPetugas = rc.gasUsed.toString();
    console.log(`Petugas: ${petugasAddr} (gasUsed ${gasGrantPetugas})`);
  } else {
    console.log("PETUGAS_ADDRESS belum diisi di .env, peran petugas belum diberikan.");
  }

  // Tiga zona dengan kuota kecil agar mudah didemokan
  const zona = [
    ["Zona Ilustrasi", 5],
    ["Zona Fotografi", 5],
    ["Zona Poster dan Desain", 5],
  ];
  const gasCreateEvent = [];
  for (const [namaZona, kuota] of zona) {
    const rc = await (await tiket.createEvent(namaZona, kuota)).wait();
    gasCreateEvent.push(rc.gasUsed.toString());
    console.log(`createEvent "${namaZona}" gasUsed ${rc.gasUsed}`);
  }

  // Konfigurasi untuk frontend (satu berkas per jaringan, dipilih otomatis berdasarkan chainId)
  const artifact = await hre.artifacts.readArtifact("TiketPameran");
  const config = {
    address,
    chainId: Number(net.chainId),
    deployBlock: deployReceipt.blockNumber,
    abi: artifact.abi,
  };
  const frontendDir = path.join(__dirname, "..", "frontend");
  fs.mkdirSync(frontendDir, { recursive: true });
  fs.writeFileSync(
    path.join(frontendDir, `config.${nama}.js`),
    "window.APP_CONFIGS = window.APP_CONFIGS || {};\n" +
      `window.APP_CONFIGS[${config.chainId}] = ` +
      JSON.stringify(config, null, 2) +
      ";\n"
  );

  // Bukti deployment untuk laporan (tidak memuat RPC URL atau kunci apa pun)
  const docsDir = path.join(__dirname, "..", "docs");
  fs.mkdirSync(docsDir, { recursive: true });
  fs.writeFileSync(
    path.join(docsDir, `deployment-${nama}.json`),
    JSON.stringify(
      {
        jaringan: nama,
        chainId: Number(net.chainId),
        alamatKontrak: address,
        deployer: panitia.address,
        petugas: petugasAddr || null,
        txDeploy: deployReceipt.hash,
        blokDeploy: deployReceipt.blockNumber,
        gasUsed: {
          deploy: deployReceipt.gasUsed.toString(),
          grantRolePetugas: gasGrantPetugas,
          createEvent: gasCreateEvent,
        },
        dicatatPada: new Date().toISOString(),
      },
      null,
      2
    ) + "\n"
  );

  console.log(`Tersimpan: frontend/config.${nama}.js dan docs/deployment-${nama}.json`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
