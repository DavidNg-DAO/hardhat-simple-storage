const { ethers } = require("hardhat")

async function main() {
    const SimpleStorage = await ethers.getContractFactory("SimpleStorage")
    console.log("Deploying contract...")
  const simpleStorage = await SimpleStorage.deploy()
await simpleStorage.waitForDeployment() // ✅ Correct
console.log(`Contract deployed to: ${simpleStorage.target}`) // ✅ Correct

}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error)
        process.exit(1)
    })


