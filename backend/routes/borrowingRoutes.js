const express = require('express');
const router = express.Router();
const borrowingController = require('../controllers/borrowingController');
const { isAuthenticated, authorizeRole } = require('../middleware/authMiddleware');

// GET all borrowings (logika filter user vs admin ada di controller)
router.get('/', isAuthenticated, borrowingController.getAllBorrowings);

// POST a borrowing request (Hanya member yang bisa mengajukan)
router.post('/request', isAuthenticated, authorizeRole('member'), borrowingController.requestBorrowing);

// PUT (accept) a borrowing request (Hanya admin yang bisa menyetujui)
router.put('/:id/accept', isAuthenticated, authorizeRole('admin'), borrowingController.acceptBorrowing);

// PUT (reject) a borrowing request (Hanya admin yang bisa menolak)
router.put('/:id/reject', isAuthenticated, authorizeRole('admin'), borrowingController.rejectBorrowing);

// POST a new borrowing (Hanya admin yang bisa mencatat peminjaman langsung)
router.post('/', isAuthenticated, authorizeRole('admin'), borrowingController.addBorrowing);

// PUT (return) a borrowed book (Hanya admin yang bisa memproses pengembalian)
router.put('/:id/return', isAuthenticated, authorizeRole('admin'), borrowingController.returnBook);

module.exports = router;
