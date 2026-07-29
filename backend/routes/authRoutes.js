const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// Rute untuk login
router.post('/login', authController.login);

// Rute untuk logout
router.post('/logout', authController.logout);

// Rute untuk mendapatkan user saat ini (dilindungi middleware)
router.get('/me', isAuthenticated, authController.getCurrentUser);

module.exports = router;
