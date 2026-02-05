const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv');

dotenv.config();

// CLOUDINARY_URL is automatically picked up by the SDK if present in process.env
// But we can also be explicit if needed.
// The format in .env is: CLOUDINARY_URL=cloudinary://<key>:<secret>@<cloud_name>
// The SDK handles this parsing automatically.

cloudinary.config({
    secure: true
});

module.exports = cloudinary;
