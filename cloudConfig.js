const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME, // Accesing the cloudiary with this piece of code 
    api_key: process.env.CLOUD_KEY,
    api_secret: process.env.CLOUD_KEY_SECRET
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params:{
        folder: "wanderlust_DEV",
        allowedFormats: ["png","jpg","jpeg"]
    }
})

module.exports = {
    cloudinary,
    storage,
};