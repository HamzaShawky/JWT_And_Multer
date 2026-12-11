// Imports
const profileController = require('../controllers/profile.controller');
const {verifyToken} = require('../middlewares/verifyToken');
const imageUploader = require('../middlewares/upload');
const router = require('express').Router();

// routes
router.get("/me",verifyToken,profileController.getProfile);
router.put("/me",verifyToken,profileController.updateProfile);
router.post("/me/image",verifyToken,imageUploader.single("profileImage"),profileController.uploadImage);

// Exports
module.exports = router;