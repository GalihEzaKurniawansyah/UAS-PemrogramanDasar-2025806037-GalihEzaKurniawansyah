const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { isAuthenticated } = require('../middleware/authMiddleware');

// GET dashboard statistics (any logged-in user can view)
router.get('/dashboard', isAuthenticated, statsController.getDashboardStats);

module.exports = router;
