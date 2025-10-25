require("@nomicfoundation/hardhat-toolbox");
require("hardhat-gas-reporter");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */

module.exports = {
  networks: {
    bnb_testnet: {
      chainId: 97,
      url: process.env.BNB_TESTNET_RPC,
      accounts: [
        process.env.PRIVATE_KEY1
      ],
    },
    bnb_mainnet: {
      chainId: 56,
      url: process.env.BNB_MAINNET_RPC,
      accounts: [
        process.env.PRIVATE_KEY
      ],
    },
  },
  solidity: {
    compilers: [{ version: "0.8.23" }],
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  gasReporter: {
    enabled: true,
    currency: "ETH",
    // coinmarketcap: 'YOUR_API_KEY',
    outputFile: "gas-report.txt",
    noColors: true,
  },
  // etherscan: {
  //   apiKey:
  // },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts",
  },
  mocha: {
    timeout: 5000,
  },
};
