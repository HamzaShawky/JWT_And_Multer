// Imports
const multer = require('multer');
const crypto = require('crypto');
const jsend = require('jsend');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, `${crypto.randomUUID().slice(0, 7)}_${file.originalname}`)
})



const imageUploader = multer({
    storage,
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true)
        }
        else {
            cb(new Error("invalid format"), false)
        }
    },
    limits: { fileSize: 1024 * 1024 * 2 }
})






// Exports
module.exports = imageUploader;