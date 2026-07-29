const db = require('../config/db');
const { isNonEmptyString, isNonNegativeInteger } = require('../utils/validators');

// Get all books with pagination, search, and category filter
exports.getAllBooks = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = (req.query.search || '').trim();
    const category = (req.query.category || '').trim();

    console.log(`[bookController.js] getAllBooks called (Page: ${page}, Limit: ${limit}, Search: "${search}", Category: "${category}")`);

    try {
        // Build WHERE clause dynamically based on search & category filter
        const whereClauses = [];
        const queryParams = [];

        if (search) {
            whereClauses.push('(title LIKE ? OR author LIKE ?)');
            queryParams.push(`%${search}%`, `%${search}%`);
        }

        if (category) {
            whereClauses.push('category = ?');
            queryParams.push(category);
        }

        const whereClause = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

        // 1. Get total number of books for pagination info (with filters applied)
        const [countRows] = await db.query(`SELECT COUNT(*) AS total FROM books ${whereClause}`, queryParams);
        const totalRecords = countRows[0].total;
        const totalPages = Math.ceil(totalRecords / limit);

        // 2. Get paginated books (with filters applied)
        const [rows] = await db.query(
            `SELECT * FROM books ${whereClause} ORDER BY id ASC LIMIT ? OFFSET ?`,
            [...queryParams, limit, offset]
        );
        console.log('[bookController.js] Books fetched:', rows.length);
        
        res.json({
            data: rows,
            pagination: {
                page: page,
                limit: limit,
                totalRecords: totalRecords,
                totalPages: totalPages
            }
        });
    } catch (error) {
        console.error('[bookController.js] Error fetching books:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Get distinct categories (used to populate the filter dropdown)
exports.getCategories = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT DISTINCT category FROM books WHERE category IS NOT NULL AND category != '' ORDER BY category ASC"
        );
        res.json(rows.map(r => r.category));
    } catch (error) {
        console.error('[bookController.js] Error fetching categories:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Get book by ID
exports.getBookById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM books WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching book:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Create a new book
exports.createBook = async (req, res) => {
    const { title, author, category, description, stock } = req.body;
    // Check if an image was uploaded
    const imagePath = req.file ? 'uploads/' + req.file.filename : null;

    if (!isNonEmptyString(title) || !isNonEmptyString(author)) {
        return res.status(400).json({ error: 'Title and author are required and cannot be empty.' });
    }
    if (!isNonNegativeInteger(stock)) {
        return res.status(400).json({ error: 'Stock must be a whole number of 0 or more.' });
    }
    try {
        // Ensure category and description are at least empty strings if not provided
        const cat = category || '';
        const desc = description || '';
        const [result] = await db.query('INSERT INTO books (title, author, category, description, stock, image_path) VALUES (?, ?, ?, ?, ?, ?)', [title.trim(), author.trim(), cat, desc, stock, imagePath]);
        res.status(201).json({ id: result.insertId, title, author, category: cat, description: desc, stock, image_path: imagePath });
    } catch (error) {
        console.error('Error creating book:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Update a book
exports.updateBook = async (req, res) => {
    const { id } = req.params;
    const { title, author, category, description, stock } = req.body;
    const imagePath = req.file ? 'uploads/' + req.file.filename : null;

    if (!isNonEmptyString(title) || !isNonEmptyString(author)) {
        return res.status(400).json({ error: 'Title and author are required and cannot be empty.' });
    }
    if (!isNonNegativeInteger(stock)) {
        return res.status(400).json({ error: 'Stock must be a whole number of 0 or more.' });
    }

    try {
         // Ensure category and description are at least empty strings if not provided
        const cat = category || '';
        const desc = description || '';

        let query = 'UPDATE books SET title = ?, author = ?, category = ?, description = ?, stock = ?';
        let params = [title.trim(), author.trim(), cat, desc, stock];

        // Only update image_path if a new image was uploaded
        if (imagePath) {
            query += ', image_path = ?';
            params.push(imagePath);
        }

        query += ' WHERE id = ?';
        params.push(id);

        const [result] = await db.query(query, params);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.json({ id, title, author, category: cat, description: desc, stock, image_path: imagePath }); // Note: image_path might be null in response if not updated, but DB is correct
    } catch (error) {
        console.error('Error updating book:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Delete a book
exports.deleteBook = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM books WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(204).send(); // No content
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
