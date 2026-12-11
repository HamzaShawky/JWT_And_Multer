// Imports
const authController = require('../controllers/auth.controller');
const express = require('express');
const router = express.Router();

// routes
router.post("/register",authController.register);
router.post("/login",authController.login);
router.post("/resend-verification",authController.verificationEmail);

// Exports
module.exports = router;