async function main() {
const [deployer] = await ethers.getSigners();
console.log('Deploying with', deployer.address);


const AccessControl = await ethers.getContractFactory('AccessControl');
const ac = await AccessControl.deploy();
await ac.deployed();
console.log('AccessControl deployed at', ac.address);
}


main().catch((err) => { console.error(err); process.exit(1); });