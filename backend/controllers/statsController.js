const db = require('../config/db');

// Get dashboard statistics: total books, total members, active borrowings, overdue books, etc.
exports.getDashboardStats = async (req, res) => {
    try {
        const [[bookCount]] = await db.query('SELECT COUNT(*) AS total FROM books');
        const [[stockSum]] = await db.query('SELECT COALESCE(SUM(stock), 0) AS total FROM books');
        const [[memberCount]] = await db.query('SELECT COUNT(*) AS total FROM members');
        const [[activeBorrowings]] = await db.query("SELECT COUNT(*) AS total FROM borrowings WHERE status = 'borrowed'");
        const [[pendingRequests]] = await db.query("SELECT COUNT(*) AS total FROM borrowings WHERE status = 'requested'");
        const [[overdueBorrowings]] = await db.query(
            "SELECT COUNT(*) AS total FROM borrowings WHERE status = 'borrowed' AND return_date IS NOT NULL AND return_date < CURDATE()"
        );
        const [[returnedTotal]] = await db.query("SELECT COUNT(*) AS total FROM borrowings WHERE status = 'returned'");

        // Top 5 categories by number of books (for a simple breakdown chart)
        const [categoryBreakdown] = await db.query(`
            SELECT COALESCE(NULLIF(category, ''), 'Uncategorized') AS category, COUNT(*) AS total
            FROM books
            GROUP BY category
            ORDER BY total DESC
            LIMIT 5
        `);

        res.json({
            totalBooks: bookCount.total,
            totalStock: stockSum.total,
            totalMembers: memberCount.total,
            activeBorrowings: activeBorrowings.total,
            pendingRequests: pendingRequests.total,
            overdueBorrowings: overdueBorrowings.total,
            returnedTotal: returnedTotal.total,
            categoryBreakdown
        });
    } catch (error) {
        console.error('[statsController.js] Error fetching dashboard stats:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
