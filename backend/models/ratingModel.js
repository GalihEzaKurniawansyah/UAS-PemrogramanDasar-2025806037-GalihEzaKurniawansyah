// models/ratingModel.js
// Data-access layer for the "book rating" feature. Keeps raw SQL
// separate from the HTTP/controller logic in controllers/ratingController.js.

const db = require('../config/db');

/**
 * Get average rating + review count for a single book.
 */
async function getSummaryForBook(bookId) {
    const [rows] = await db.query(
        `SELECT
            COUNT(*) AS reviewCount,
            COALESCE(ROUND(AVG(rating), 2), 0) AS averageRating
         FROM book_ratings
         WHERE book_id = ?`,
        [bookId]
    );
    return {
        bookId: Number(bookId),
        averageRating: Number(rows[0].averageRating),
        reviewCount: rows[0].reviewCount
    };
}

/**
 * Get average rating + review count for a batch of books in one query.
 * Used by the book list page so we don't fire one request per row.
 */
async function getSummaryForBooks(bookIds) {
    if (!bookIds || bookIds.length === 0) return {};

    const placeholders = bookIds.map(() => '?').join(',');
    const [rows] = await db.query(
        `SELECT
            book_id AS bookId,
            COUNT(*) AS reviewCount,
            COALESCE(ROUND(AVG(rating), 2), 0) AS averageRating
         FROM book_ratings
         WHERE book_id IN (${placeholders})
         GROUP BY book_id`,
        bookIds
    );

    const summaryMap = {};
    rows.forEach(row => {
        summaryMap[row.bookId] = {
            averageRating: Number(row.averageRating),
            reviewCount: row.reviewCount
        };
    });
    return summaryMap;
}

/**
 * Get all individual ratings/reviews for a book, newest first, with the
 * reviewer's name joined in.
 */
async function getRatingsForBook(bookId) {
    const [rows] = await db.query(
        `SELECT
            br.id,
            br.book_id,
            br.member_id,
            br.rating,
            br.review,
            br.created_at,
            br.updated_at,
            m.name AS member_name
         FROM book_ratings br
         JOIN members m ON br.member_id = m.id
         WHERE br.book_id = ?
         ORDER BY br.created_at DESC`,
        [bookId]
    );
    return rows;
}

/**
 * Get a specific member's rating for a specific book (or null if none yet).
 */
async function getMemberRatingForBook(bookId, memberId) {
    const [rows] = await db.query(
        'SELECT * FROM book_ratings WHERE book_id = ? AND member_id = ?',
        [bookId, memberId]
    );
    return rows[0] || null;
}

async function getRatingById(id) {
    const [rows] = await db.query('SELECT * FROM book_ratings WHERE id = ?', [id]);
    return rows[0] || null;
}

/**
 * Create a new rating, or update the member's existing rating for that book
 * (a member may only have one rating per book — enforced by a UNIQUE key).
 */
async function upsertRating(bookId, memberId, rating, review) {
    await db.query(
        `INSERT INTO book_ratings (book_id, member_id, rating, review)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE rating = VALUES(rating), review = VALUES(review)`,
        [bookId, memberId, rating, review || null]
    );
    return getMemberRatingForBook(bookId, memberId);
}

async function deleteRating(id) {
    const [result] = await db.query('DELETE FROM book_ratings WHERE id = ?', [id]);
    return result.affectedRows > 0;
}

module.exports = {
    getSummaryForBook,
    getSummaryForBooks,
    getRatingsForBook,
    getMemberRatingForBook,
    getRatingById,
    upsertRating,
    deleteRating
};
