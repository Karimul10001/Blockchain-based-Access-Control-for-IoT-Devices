const { ethers } = require('ethers');
let contract;


async function init(signerPrivateKey) {
const wallet = new ethers.Wallet(signerPrivateKey, provider);
signer = wallet;
contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
}


async function issueCapability(req, res) {
try {
const { grantee, resource, validSeconds } = req.body; // resource is string, will be converted to bytes32
const resourceBytes32 = ethers.toUtf8Bytes(resource);
// simple pack to 32 bytes: use ethers.id if you prefer a fixed hash
const resourceHash = ethers.keccak256(resourceBytes32);


const tx = await contract.issueCapability(grantee, resourceHash, validSeconds);
const receipt = await tx.wait();
// find tokenId from emitted event if needed. For simplicity, parse logs is omitted here
res.json({ success: true, txHash: receipt.transactionHash });
} catch (err) {
console.error(err);
res.status(500).json({ error: err.toString() });
}
}


async function revokeCapability(req, res) {
try {
const { tokenId } = req.body;
const tx = await contract.revokeCapability(tokenId);
const receipt = await tx.wait();
res.json({ success: true, txHash: receipt.transactionHash });
} catch (err) {
console.error(err);
res.status(500).json({ error: err.toString() });
}
}


async function checkCapability(req, res) {
try {
const { tokenId, who, resource } = req.body;
const resourceHash = ethers.keccak256(ethers.toUtf8Bytes(resource));
const ok = await contract.checkCapability(tokenId, who, resourceHash);
res.json({ ok });
} catch (err) {
console.error(err);
res.status(500).json({ error: err.toString() });
}
}


module.exports = { init, issueCapability, revokeCapability, checkCapability };