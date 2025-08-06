const { ethers } = require("hardhat");

async function main() {
  const contractAddress = "0x610178dA211FEF7D417bC0e6FeD39F05609AD788"; // Replace with your deployed address

  const [deployer] = await ethers.getSigners();

  const simpleStorageFactory = await ethers.getContractFactory("SimpleStorage");
  const simpleStorage = await simpleStorageFactory.attach(contractAddress).connect(deployer);

  // Store a number
  console.log("📥 Storing value...");
  const txResponse = await simpleStorage.store(42);
  await txResponse.wait();

  // Retrieve the number
  const value = await simpleStorage.retrieve();
  console.log(`✅ Stored value is: ${value.toString()}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error running interaction script:", error);
    process.exit(1);
  });
