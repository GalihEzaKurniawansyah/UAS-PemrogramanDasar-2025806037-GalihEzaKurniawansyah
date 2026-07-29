// Middleware untuk memeriksa apakah pengguna sudah login
exports.isAuthenticated = (req, res, next) => {
    if (req.session && req.session.user) {
        return next();
    }
    res.status(401).json({ message: 'Unauthorized. Please log in.' });
};

// Middleware untuk memeriksa peran (role) pengguna
// Menerima satu atau lebih peran yang diizinkan sebagai argumen
exports.authorizeRole = (...roles) => {
    return (req, res, next) => {
        if (!req.session || !req.session.user) {
            return res.status(401).json({ message: 'Unauthorized. Please log in.' });
        }

        if (roles.includes(req.session.user.role)) {
            return next();
        }

        res.status(403).json({ message: 'Forbidden. You do not have permission to access this resource.' });
    };
};
