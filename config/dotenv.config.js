const dotenv = require('dotenv');
const path = require('path');

// Load .env file from the config directory
dotenv.config({ path: path.join(__dirname, '.env') });

module.exports = dotenv;
