const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const session = require('express-session');
const cookieParser = require('cookie-parser');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = 3000;
const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(cookieParser());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false, // Set ke true jika menggunakan HTTPS di produksi
        maxAge: 24 * 60 * 60 * 1000 // 1 hari
    }
}));

// Middleware untuk cek sesi login sebelum melayani file statis HTML yang dilindungi
const protectHtmlMiddleware = (req, res, next) => {
    // Daftar halaman HTML yang dilindungi (tidak termasuk login.html)
    const protectedPages = [
        '/',
        '/index.html',
        '/books.html',
        '/add-book.html',
        '/members.html',
        '/add-member.html',
        '/borrow.html',
        '/borrowings.html'
    ];

    // Jika path request ada di dalam daftar halaman yang dilindungi
    if (protectedPages.includes(req.path)) {
        // Dan tidak ada sesi user (belum login)
        if (!req.session || !req.session.user) {
            // Redirect ke halaman login
            return res.redirect('/login.html');
        }
    }
    // Lanjutkan ke middleware berikutnya (express.static atau route handler lainnya)
    next();
};

// Pasang middleware ini SEBELUM express.static
app.use(protectHtmlMiddleware);

app.use(express.static(FRONTEND_DIR));

// Book cover images live in frontend/assets/uploads, but are referenced in the
// database/app as `uploads/<filename>` (no path change needed there)
app.use('/uploads', express.static(path.join(FRONTEND_DIR, 'assets', 'uploads')));

// Import Routes
const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const memberRoutes = require('./routes/memberRoutes');
const borrowingRoutes = require('./routes/borrowingRoutes');
const statsRoutes = require('./routes/statsRoutes');
const ratingRoutes = require('./routes/ratingRoutes');

// Use Routes
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/borrowings', borrowingRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/ratings', ratingRoutes);


// Root route to serve the frontend (also protected)
app.get('/', protectHtmlMiddleware, (req, res) => {
    res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
    console.log('Menerima SIGINT. Menutup server...');
    process.exit(0);
});

process.on('exit', (code) => {
    console.log(`Proses keluar dengan kode: ${code}`);
});
