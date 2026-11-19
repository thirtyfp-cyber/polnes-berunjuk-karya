require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const kunci = (process.env.DEPLOYER_PRIVATE_KEY || "")
  .trim()
  .replace(/^0x/, "");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts: kunci ? ["0x" + kunci] : [],
    },
  },
};
