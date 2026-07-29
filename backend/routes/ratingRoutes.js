const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { isAuthenticated, authorizeRole } = require('../middleware/authMiddleware');

// GET bulk rating summaries for multiple books, e.g. /api/ratings/summary?bookIds=1,2,3
router.get('/summary', isAuthenticated, ratingController.getSummaryForBooks);

// GET all ratings/reviews for one book (with its average rating)
router.get('/book/:bookId', isAuthenticated, ratingController.getBookRatings);

// GET the current member's own rating for a book (used to pre-fill the star widget)
router.get('/book/:bookId/mine', isAuthenticated, authorizeRole('member'), ratingController.getMyRatingForBook);

// POST a new rating, or update an existing one (member only)
router.post('/book/:bookId', isAuthenticated, authorizeRole('member'), ratingController.submitRating);

// DELETE a rating (owner or admin - checked inside the controller)
router.delete('/:id', isAuthenticated, ratingController.deleteRating);

module.exports = router;
