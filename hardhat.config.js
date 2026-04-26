require("@nomicfoundation/hardhat-toolbox");
require("@openzeppelin/hardhat-upgrades");

const SEPOLIA_RPC_URL = "https://eth-sepolia.g.alchemy.com/v2/oXB_d48qMmsrjsjVqDDkm";
const PRIVATE_KEY = "e2c3a859b40379ab9fe27ddbebc0400961dbbac83d0a2d0651d564e886d61fd7";

module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: SEPOLIA_RPC_URL,
      accounts: [PRIVATE_KEY],
      timeout: 120000,
    },
  },
};
