// SPDX-License-Identifier: MIT
uint256 expiresAt; // unix timestamp
bool valid;
}


uint256 public nextTokenId;
mapping(uint256 => Capability) public capabilities;


event RoleGranted(bytes32 role, address account);
event RoleRevoked(bytes32 role, address account);
event CapabilityIssued(uint256 tokenId, address grantee, bytes32 resource, uint256 expiresAt);
event CapabilityRevoked(uint256 tokenId);


modifier onlyAdmin() {
require(msg.sender == admin, "Only admin");
_;
}


constructor() {
admin = msg.sender;
nextTokenId = 1;
}


function grantRole(bytes32 role, address account) external onlyAdmin {
roles[role][account] = true;
emit RoleGranted(role, account);
}


function revokeRole(bytes32 role, address account) external onlyAdmin {
roles[role][account] = false;
emit RoleRevoked(role, account);
}


function issueCapability(address grantee, bytes32 resource, uint256 validSeconds) external onlyAdmin returns (uint256) {
require(grantee != address(0), "invalid grantee");
uint256 tokenId = nextTokenId++;
uint256 expiresAt = block.timestamp + validSeconds;
capabilities[tokenId] = Capability({grantee: grantee, resource: resource, expiresAt: expiresAt, valid: true});
emit CapabilityIssued(tokenId, grantee, resource, expiresAt);
return tokenId;
}


function revokeCapability(uint256 tokenId) external onlyAdmin {
Capability storage c = capabilities[tokenId];
require(c.valid, "not active");
c.valid = false;
emit CapabilityRevoked(tokenId);
}


function checkCapability(uint256 tokenId, address who, bytes32 resource) external view returns (bool) {
Capability storage c = capabilities[tokenId];
if (!c.valid) return false;
if (c.grantee != who) return false;
if (c.resource != resource) return false;
if (block.timestamp > c.expiresAt) return false;
return true;
}
}