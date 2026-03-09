import { ethers, artifacts, network } from "hardhat";
import { readJson, deployContract, executeTx } from "./utils";

async function main() {
    const [deployer] = await ethers.getSigners();

    const networkName = network.name;
    console.log("current network:", networkName);

    const options = { signer: deployer };
    await deployContract("ConditionalTokens", "conditionalTokens", options, null, []);

    console.log("finished");
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
