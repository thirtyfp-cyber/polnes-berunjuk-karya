const { expect } = require("chai");
const { ethers } = require("hardhat");
const {
  loadFixture,
} = require("@nomicfoundation/hardhat-toolbox/network-helpers");

describe("TiketPameran", function () {
  // Penyimpanan:depploy kontrak dan beri peran petugas
  async function deployFixture() {
    const [panitia, petugas, peserta1, peserta2, orangLain] =
      await ethers.getSigners();

    const Tiket = await ethers.getContractFactory("TiketPameran");
    const tiket = await Tiket.deploy();
    await tiket.waitForDeployment();

    const PANITIA_ROLE = await tiket.PANITIA_ROLE();
    const PETUGAS_ROLE = await tiket.PETUGAS_ROLE();
    await tiket.grantRole(PETUGAS_ROLE, petugas.address);

    return {
      tiket,
      panitia,
      petugas,
      peserta1,
      peserta2,
      orangLain,
      PANITIA_ROLE,
      PETUGAS_ROLE,
    };
  }

  //penyiapan: sama seperti diatas ditambah satu zona berkuota 2
  async function denganZonaFixture() {
    const base = await deployFixture();
    await base.tiket.createEvent("Zona Ilustrasi", 2);
    return base;
  }

  const URI = "ipfs://bafyContohCID/metadata.json";

  describe("Pembuatan zona (createEvent)", function () {
    it("panitia dapat membuat zona dan event terpencar", async function () {
      const { tiket } = await loadFixture(deployFixture);

      await expect(tiket.createEvent("Zona Ilustrasi", 10))
        .to.emit(tiket, "EventCreated")
        .withArgs(1, "Zona Ilustrasi", 10);

      const e = await tiket.events_(1);
      expect(e.name).to.equal("Zona Ilustrasi");
      expect(e.quota).to.equal(10);
      expect(e.issued).to.equal(0);
      expect(e.exists).to.equal(true);
    });

    it("akun tanpa peran panitia ditolak", async function () {
      const { tiket, orangLain, PANITIA_ROLE } = await loadFixture(
        deployFixture,
      );

      await expect(tiket.connect(orangLain).createEvent("Zona X", 5))
        .to.be.revertedWithCustomError(
          tiket,
          "AccessControlUnauthorizedAccount",
        )
        .withArgs(orangLain.address, PANITIA_ROLE);
    });

    it("kuota 0 ditolak", async function () {
      const { tiket } = await loadFixture(deployFixture);

      await expect(tiket.createEvent("Zona X", 0)).to.be.revertedWith(
        "Kuota harus lebih dari 0",
      );
    });

    it("nama kosong ditolak", async function () {
      const { tiket } = await loadFixture(deployFixture);

      await expect(tiket.createEvent("", 5)).to.be.revertedWith("Nama kosong");
    });
  });

  describe("Penerbitan tiket (issueTicket)", function () {
    it("penerbitan sah: pemilik, saldo, jumlah terbit, dan event benar", async function () {
      const { tiket, peserta1 } = await loadFixture(denganZonaFixture);

      await expect(tiket.issueTicket(peserta1.address, 1, URI))
        .to.emit(tiket, "TicketIssued")
        .withArgs(1, 1, peserta1.address);

      expect(await tiket.ownerOf(1)).to.equal(peserta1.address);
      expect(await tiket.balanceOf(peserta1.address)).to.equal(1);
      expect((await tiket.events_(1)).issued).to.equal(1);
      expect(await tiket.ticketEvent(1)).to.equal(1);
    });

    it("tokenURI mengembalikan metadata yang benar", async function () {
      const { tiket, peserta1 } = await loadFixture(denganZonaFixture);
      await tiket.issueTicket(peserta1.address, 1, URI);

      expect(await tiket.tokenURI(1)).to.equal(URI);
    });

    it("akun tanpa peran panitia tidak bisa menerbitkan tiket", async function () {
      const { tiket, orangLain, peserta1, PANITIA_ROLE } = await loadFixture(
        denganZonaFixture,
      );

      await expect(
        tiket.connect(orangLain).issueTicket(peserta1.address, 1, URI),
      )
        .to.be.revertedWithCustomError(
          tiket,
          "AccessControlUnauthorizedAccount",
        )
        .withArgs(orangLain.address, PANITIA_ROLE);
    });

    it("penerima alamat nol ditolak", async function () {
      const { tiket } = await loadFixture(denganZonaFixture);

      await expect(
        tiket.issueTicket(ethers.ZeroAddress, 1, URI),
      ).to.be.revertedWith("Penerima tidak valid");
    });

    it("zona yang tidak ada ditolak", async function () {
      const { tiket, peserta1 } = await loadFixture(denganZonaFixture);

      await expect(
        tiket.issueTicket(peserta1.address, 99, URI),
      ).to.be.revertedWith("Zona tidak ditemukan");
    });

    it("penerbitan melebihi kuota ditolak", async function () {
      const { tiket, peserta1, peserta2, orangLain } = await loadFixture(
        denganZonaFixture,
      );

      await tiket.issueTicket(peserta1.address, 1, URI);
      await tiket.issueTicket(peserta2.address, 1, URI);

      await expect(
        tiket.issueTicket(orangLain.address, 1, URI),
      ).to.be.revertedWith("Kuota habis");
    });

    it("revert tidak mengubah state", async function () {
      const { tiket, peserta1, peserta2, orangLain } = await loadFixture(
        denganZonaFixture,
      );

      await tiket.issueTicket(peserta1.address, 1, URI);
      await tiket.issueTicket(peserta2.address, 1, URI);
      await expect(tiket.issueTicket(orangLain.address, 1, URI)).to.be.reverted;

      expect((await tiket.events_(1)).issued).to.equal(2);
      expect(await tiket.balanceOf(orangLain.address)).to.equal(0);
    });
  });

  describe("Check-in", function () {
    async function denganTiketFixture() {
      const base = await denganZonaFixture();
      await base.tiket.issueTicket(base.peserta1.address, 1, URI);
      return base;
    }

    it("petugas dapat check-in dan event terpancar", async function () {
      const { tiket, petugas } = await loadFixture(denganTiketFixture);

      await expect(tiket.connect(petugas).checkIn(1))
        .to.emit(tiket, "TicketUsed")
        .withArgs(1, petugas.address);

      expect(await tiket.used(1)).to.equal(true);
    });

    it("check-in kedua pada tiket yang sama ditolak", async function () {
      const { tiket, petugas } = await loadFixture(denganTiketFixture);
      await tiket.connect(petugas).checkIn(1);

      await expect(tiket.connect(petugas).checkIn(1)).to.be.revertedWith(
        "Tiket sudah dipakai",
      );
    });

    it("akun tanpa peran petugas tidak bisa check-in", async function () {
      const { tiket, orangLain, PETUGAS_ROLE } = await loadFixture(
        denganTiketFixture,
      );

      await expect(tiket.connect(orangLain).checkIn(1))
        .to.be.revertedWithCustomError(
          tiket,
          "AccessControlUnauthorizedAccount",
        )
        .withArgs(orangLain.address, PETUGAS_ROLE);
    });

    it("check-in pada tiket yang tidak ada ditolak", async function () {
      const { tiket, petugas } = await loadFixture(denganTiketFixture);

      await expect(tiket.connect(petugas).checkIn(99))
        .to.be.revertedWithCustomError(tiket, "ERC721NonexistentToken")
        .withArgs(99);
    });
  });

  describe("Transfer", function () {
    async function denganTiketFixture() {
      const base = await denganZonaFixture();
      await base.tiket.issueTicket(base.peserta1.address, 1, URI);
      return base;
    }

    it("pemilik dapat memindahkan tiketnya", async function () {
      const { tiket, peserta1, peserta2 } = await loadFixture(
        denganTiketFixture,
      );

      await tiket
        .connect(peserta1)
        .transferFrom(peserta1.address, peserta2.address, 1);

      expect(await tiket.ownerOf(1)).to.equal(peserta2.address);
      expect(await tiket.balanceOf(peserta1.address)).to.equal(0);
      expect(await tiket.balanceOf(peserta2.address)).to.equal(1);
    });

    it("pihak lain tidak bisa memindahkan tiket orang lain", async function () {
      const { tiket, peserta1, orangLain } = await loadFixture(
        denganTiketFixture,
      );

      await expect(
        tiket
          .connect(orangLain)
          .transferFrom(peserta1.address, orangLain.address, 1),
      )
        .to.be.revertedWithCustomError(tiket, "ERC721InsufficientApproval")
        .withArgs(orangLain.address, 1);
    });

    it("transfer ke alamat nol ditolak", async function () {
      const { tiket, peserta1 } = await loadFixture(denganTiketFixture);

      await expect(
        tiket
          .connect(peserta1)
          .transferFrom(peserta1.address, ethers.ZeroAddress, 1),
      )
        .to.be.revertedWithCustomError(tiket, "ERC721InvalidReceiver")
        .withArgs(ethers.ZeroAddress);
    });
  });

  describe("Antarmuka", function () {
    it("mendukung antarmuka ERC-721", async function () {
      const { tiket } = await loadFixture(deployFixture);

      expect(await tiket.supportsInterface("0x80ac58cd")).to.equal(true);
    });
  });
});
