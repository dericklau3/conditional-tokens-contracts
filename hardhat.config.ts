import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import 'solidity-docgen';
import "hardhat-contract-sizer";
import "hardhat-storage-layout-json";
import 'dotenv/config';
import "@nomicfoundation/hardhat-foundry";
import * as tdly from "@tenderly/hardhat-tenderly";
tdly.setup({
  automaticVerifications: false,
});

const config: HardhatUserConfig = {
  solidity: {
    compilers: [
      {
        version: "0.5.10",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200
          }
        }
      }
    ]
  },
  networks: {
    basetest: {
      url: `${process.env.BASETEST_NETWORK}`,
      chainId: 84532,
      accounts: [`${process.env.PRIVATEKEY}`]
    }
  },
  contractSizer: {
    alphaSort: true,
    disambiguatePaths: false,
    runOnCompile: false,
    strict: true,
  }
};

export default config;