// controllers/ratingController.js
// HTTP handlers for the book rating feature. All database access goes
// through models/ratingModel.js.

const ratingModel = require('../models/ratingModel');

// GET /api/ratings/summary?bookIds=1,2,3
// Bulk average rating + review count for a list of books (used on books.html)
exports.getSummaryForBooks = async (req, res) => {
    const bookIdsParam = req.query.bookIds || '';
    const bookIds = bookIdsParam
        .split(',')
        .map(id => parseInt(id, 10))
        .filter(id => !Number.isNaN(id));

    if (bookIds.length === 0) {
        return res.json({});
    }

    try {
        const summaryMap = await ratingModel.getSummaryForBooks(bookIds);
        res.json(summaryMap);
    } catch (error) {
        console.error('[ratingController.js] Error fetching rating summaries:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// GET /api/ratings/book/:bookId
// Full list of reviews for one book plus its average rating
exports.getBookRatings = async (req, res) => {
    const { bookId } = req.params;
    try {
        const [summary, ratings] = await Promise.all([
            ratingModel.getSummaryForBook(bookId),
            ratingModel.getRatingsForBook(bookId)
        ]);
        res.json({ ...summary, ratings });
    } catch (error) {
        console.error('[ratingController.js] Error fetching book ratings:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// GET /api/ratings/book/:bookId/mine
// The logged-in member's own rating for a book (to pre-fill the star widget)
exports.getMyRatingForBook = async (req, res) => {
    const { bookId } = req.params;
    const memberId = req.session.user.id;
    try {
        const myRating = await ratingModel.getMemberRatingForBook(bookId, memberId);
        res.json(myRating || null);
    } catch (error) {
        console.error('[ratingController.js] Error fetching member rating:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// POST /api/ratings/book/:bookId
// Body: { rating: 1-5, review: string (optional) }
// Members only. Creates a new rating or updates their existing one.
exports.submitRating = async (req, res) => {
    const { bookId } = req.params;
    const memberId = req.session.user.id;
    const { rating, review } = req.body;

    const numericRating = parseInt(rating, 10);
    if (!numericRating || numericRating < 1 || numericRating > 5) {
        return res.status(400).json({ error: 'Rating must be a number between 1 and 5.' });
    }

    if (review && review.length > 1000) {
        return res.status(400).json({ error: 'Review must be 1000 characters or fewer.' });
    }

    try {
        const savedRating = await ratingModel.upsertRating(bookId, memberId, numericRating, review);
        const summary = await ratingModel.getSummaryForBook(bookId);
        res.status(201).json({ rating: savedRating, summary });
    } catch (error) {
        console.error('[ratingController.js] Error submitting rating:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// DELETE /api/ratings/:id
// A member can delete their own rating; an admin can delete any rating.
exports.deleteRating = async (req, res) => {
    const { id } = req.params;
    const currentUser = req.session.user;

    try {
        const existingRating = await ratingModel.getRatingById(id);
        if (!existingRating) {
            return res.status(404).json({ error: 'Rating not found' });
        }

        const isOwner = existingRating.member_id === currentUser.id;
        const isAdmin = currentUser.role === 'admin';
        if (!isOwner && !isAdmin) {
            return res.status(403).json({ error: 'You do not have permission to delete this rating.' });
        }

        await ratingModel.deleteRating(id);
        res.status(204).send();
    } catch (error) {
        console.error('[ratingController.js] Error deleting rating:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
