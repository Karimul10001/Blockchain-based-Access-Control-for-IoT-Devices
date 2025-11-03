const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const aclController = require('./controllers/aclController');


const app = express();
app.use(cors());
app.use(bodyParser.json());


// init contract signer with private key from env
const SIGNER_PRIVATE_KEY = process.env.SIGNER_PRIVATE_KEY || '0x...';
aclController.init(SIGNER_PRIVATE_KEY);


app.post('/issue', aclController.issueCapability);
app.post('/revoke', aclController.revokeCapability);
app.post('/check', aclController.checkCapability);


app.listen(3000, () => console.log('ACL backend running on :3000'));