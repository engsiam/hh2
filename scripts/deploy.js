const hre = require("hardhat");

async function main() {
  const SimpleBank = await hre.ethers.getContractFactory("SimpleBank");

  const simpleBank = await SimpleBank.deploy();
  await simpleBank.waitForDeployment();

  // ✅ FIX
  const address = await simpleBank.getAddress();

  console.log("SimpleBank deployed to:", address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });