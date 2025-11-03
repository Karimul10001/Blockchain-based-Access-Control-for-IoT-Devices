onst { ethers } = require('ethers');


// Hardhat local network default RPC
const provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');


module.exports = provider;