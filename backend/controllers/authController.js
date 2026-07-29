const db = require('../config/db');
const crypto = require('crypto');

// Login user
exports.login = async (req, res) => {
    const { email, password } = req.body;
    console.log('--- Login Attempt ---');
    console.log('Email:', email);

    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide email and password.' });
    }

    const query = 'SELECT * FROM members WHERE email = ?';
    try {
        const [results] = await db.query(query, [email]);

        if (results.length === 0) {
            console.log('User not found.');
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        const user = results[0];
        console.log('User found:', user.email);
        
        // Hash password yang dimasukkan dengan MD5 (menggunakan modul crypto bawaan)
        const hashedPassword = crypto.createHash('md5').update(password).digest('hex');
        console.log('Input password (MD5):', hashedPassword);
        console.log('Stored password (DB):', user.password);

        // Bandingkan dengan hash di database
        if (hashedPassword !== user.password) {
            console.log('Password mismatch.');
            return res.status(401).json({ message: 'Invalid email or password.' });
        }

        // Login berhasil, buat sesi
        console.log('Login successful.');
        req.session.user = {
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name
        };

        res.status(200).json({ 
            message: 'Login successful',
            user: req.session.user
        });
    } catch (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error', error: err });
    }
};

// Logout user
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ message: 'Could not log out.' });
        }
        res.clearCookie('connect.sid'); // Hapus cookie sesi default
        res.status(200).json({ message: 'Logout successful' });
    });
};

// Get current user (untuk frontend)
exports.getCurrentUser = (req, res) => {
    if (req.session && req.session.user) {
        res.status(200).json({ user: req.session.user });
    } else {
        res.status(401).json({ message: 'Not authenticated' });
    }
};
