const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const multer = require('multer');
const path = require('path');
const { isAuthenticated, authorizeRole } = require('../middleware/authMiddleware');

// Configure multer for file uploads
// Uploaded book covers are stored in frontend/assets/uploads so the static
// file server (mounted at /uploads in app.js) can serve them directly.
const UPLOAD_DIR = path.join(__dirname, '..', '..', 'frontend', 'assets', 'uploads');

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        // Create a unique filename: timestamp + original extension
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

// Filter to accept only images
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

const upload = multer({ storage: storage, fileFilter: fileFilter });

// GET all books
router.get('/', isAuthenticated, bookController.getAllBooks);

// GET distinct categories (for the category filter dropdown)
router.get('/meta/categories', isAuthenticated, bookController.getCategories);

// GET book by ID
router.get('/:id', isAuthenticated, bookController.getBookById);

// POST a new book (with image upload)
router.post('/', isAuthenticated, authorizeRole('admin'), upload.single('image'), bookController.createBook);

// PUT (update) a book (with optional image upload)
router.put('/:id', isAuthenticated, authorizeRole('admin'), upload.single('image'), bookController.updateBook);

// DELETE a book
router.delete('/:id', isAuthenticated, authorizeRole('admin'), bookController.deleteBook);

module.exports = router;
