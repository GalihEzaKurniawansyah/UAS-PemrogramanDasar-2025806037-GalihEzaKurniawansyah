const db = require('../config/db');
const { isNonEmptyString, isValidEmail, isValidPhone } = require('../utils/validators');

// Get all members with pagination and search
exports.getAllMembers = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = (req.query.search || '').trim();

    console.log(`[memberController.js] getAllMembers called (Page: ${page}, Limit: ${limit}, Search: "${search}")`);

    try {
        const whereClauses = [];
        const queryParams = [];

        if (search) {
            whereClauses.push('(name LIKE ? OR email LIKE ? OR phone LIKE ?)');
            queryParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        const whereClause = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

        // 1. Get total number of members for pagination info (with filters applied)
        const [countRows] = await db.query(`SELECT COUNT(*) AS total FROM members ${whereClause}`, queryParams);
        const totalRecords = countRows[0].total;
        const totalPages = Math.ceil(totalRecords / limit);

        // 2. Get paginated members (with filters applied)
        const [rows] = await db.query(
            `SELECT * FROM members ${whereClause} ORDER BY id ASC LIMIT ? OFFSET ?`,
            [...queryParams, limit, offset]
        );
        console.log('[memberController.js] Members fetched:', rows.length);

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
        console.error('[memberController.js] Error fetching members:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Get member by ID
exports.getMemberById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM members WHERE id = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Member not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching member:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Create a new member
exports.createMember = async (req, res) => {
    const { name, email, phone } = req.body;
    if (!name || !email || !phone) {
        return res.status(400).json({ error: 'Name, email, and phone are required' });
    }
    try {
        const [result] = await db.query('INSERT INTO members (name, email, phone) VALUES (?, ?, ?)', [name, email, phone]);
        res.status(201).json({ id: result.insertId, name, email, phone });
    } catch (error) {
        console.error('Error creating member:', error);
        // Check for duplicate email
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Update a member
exports.updateMember = async (req, res) => {
    const { id } = req.params;
    const { name, email, phone } = req.body;
    try {
        const [result] = await db.query('UPDATE members SET name = ?, email = ?, phone = ? WHERE id = ?', [name, email, phone, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Member not found' });
        }
        res.json({ id, name, email, phone });
    } catch (error) {
        console.error('Error updating member:', error);
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Delete a member
exports.deleteMember = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await db.query('DELETE FROM members WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Member not found' });
        }
        res.status(204).send(); // No content
    } catch (error) {
        console.error('Error deleting member:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
