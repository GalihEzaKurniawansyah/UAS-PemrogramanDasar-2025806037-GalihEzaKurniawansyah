const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const { isAuthenticated, authorizeRole } = require('../middleware/authMiddleware');

// Semua rute di bawah ini hanya untuk admin
router.use(isAuthenticated, authorizeRole('admin'));

// GET all members
router.get('/', memberController.getAllMembers);

// GET member by ID
router.get('/:id', memberController.getMemberById);

// POST a new member
router.post('/', memberController.createMember);

// PUT (update) a member
router.put('/:id', memberController.updateMember);

// DELETE a member
router.delete('/:id', memberController.deleteMember);

module.exports = router;
