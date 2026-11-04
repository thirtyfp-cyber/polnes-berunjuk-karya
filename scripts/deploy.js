const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [panitia, petugas] = await hre.ethers.getSigners();

  const Tiket = await hre.ethers.getContractFactory("TiketPameran");
  const tiket = await Tiket.deploy();
  await tiket.waitForDeployment();
  const address = await tiket.getAddress();

  //Akun #1 menjadi petugas check-in
  await (
    await tiket.grantRole(await tiket.PETUGAS_ROLE(), petugas.address)
  ).wait();

  // TIga zona dengan kuota kecil agar mudah didemokan
  await (await tiket.createEvent("Zona Ilustrasi", 5)).wait();
  await (await tiket.createEvent("Zona Fotografi", 5)).wait();
  await (await tiket.createEvent("Zona Poster dan Desain", 5)).wait();

  const net = await hre.ethers.provider.getNetwork();
  const artifact = await hre.artifacts.readArtifact("TiketPameran");
  const config = { address, chainId: Number(net.chainId), abi: artifact };

  fs.mkdirSync(path.join(__dirname, "..", "frontend"), { recursive: true });
  fs.writeFileSync(
    path.join(__dirname, "..", "frontend", "config.js"),
    "window.APP_CONFIG = " + JSON.stringify(config, null, 2) + ";\n",
  );

  console.log("Kontrak di-deploy ke:", address);
  console.log("Panitia :", panitia.address);
  console.log("petugas :", petugas.address);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
