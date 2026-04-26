const { ethers, upgrades } = require("hardhat");
const fs = require("fs"); // Node.js File System module

async function main() {
  const threshold = 25;
  console.log("Starting deployment of ShipmentTracker on Sepolia...");

  // --- PROVIDER CONNECTIVITY PRE-CHECK ---
  try {
    const provider = ethers.provider;
    const network = await provider.getNetwork();
    const blockNumber = await provider.getBlockNumber();
    console.log(
      `✅ Connected to ${network.name} (chainId: ${network.chainId}) at block ${blockNumber}`
    );
  } catch (err) {
    console.error(
      "❌ Failed to connect to the Sepolia RPC endpoint."
    );
    console.error(
      "   Common fixes:"
    );
    console.error(
      "   1. Check your .env file contains ALCHEMY_SEPOLIA_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY"
    );
    console.error(
      "   2. If you don't have an Alchemy key, the script will fall back to https://rpc.sepolia.org"
    );
    console.error(
      "   3. Check your internet connection / VPN / firewall settings"
    );
    console.error("   Original error:", err.message);
    process.exit(1);
  }
  // ---------------------------------------

  const ShipmentTracker = await ethers.getContractFactory("ShipmentTracker");

  const proxy = await upgrades.deployProxy(ShipmentTracker, [threshold], {
    initializer: "initialize",
  });

  await proxy.deployed();

  const proxyAddress = proxy.address;
  const implementationAddress = await upgrades.erc1967.getImplementationAddress(proxyAddress);

  // --- AUTO-FILE CREATION LOGIC ---
  const deploymentData = {
    network: "sepolia",
    shipmentTrackerProxy: proxyAddress,
    shipmentTrackerImplementation: implementationAddress,
    deploymentDate: new Date().toISOString(),
    contractName: "ShipmentTracker"
  };

  // Write the file to your project root
  fs.writeFileSync(
    "address-deployment.json", 
    JSON.stringify(deploymentData, null, 2)
  );
  // --------------------------------

  console.log("-----------------------------------------------");
  console.log("Proxy Address:", proxyAddress);
  console.log("Implementation Address:", implementationAddress);
  console.log("FILE CREATED: address-deployment.json");
  console.log("-----------------------------------------------");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
