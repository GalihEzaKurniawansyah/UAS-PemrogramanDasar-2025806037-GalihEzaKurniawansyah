# Library Management System

Nama Mahasiswa:Galih Eza Kurniawansyah
NPM: 2025806037
Kelas: Teknologi Informasi 2 Pagi
Tema Proyek: Library Management System
Repository GitHub:

## Deskripsi Singkat

Library Management System adalah aplikasi web sederhana untuk mengelola operasional perpustakaan: katalog buku, data anggota, dan proses peminjaman/pengembalian buku. Aplikasi ini memiliki dua peran pengguna — **Admin** (mengelola buku, anggota, dan memproses peminjaman) dan **Member** (mencari buku, mengajukan peminjaman, serta memberi rating/ulasan buku).

## Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3, JavaScript (Fetch API, DOM Manipulation, Event Listener, Async/Await)
- **Backend:** Node.js, Express.js
- **Database:** MySQL (via `mysql2`)
- **Autentikasi:** `express-session` + `cookie-parser` (session di server, password di-hash MD5)
- **Upload file:** `multer` (untuk sampul buku)

## Fitur

### Wajib

| Ketentuan | Implementasi |
|---|---|
| Database — min. 3 tabel berelasi | `books`, `members`, `borrowings` (FK → books, members), `book_ratings` (FK → books, members) |
| CRUD lengkap 2+ entitas | **Books** dan **Members** sama-sama punya Create, Read, Update, Delete |
| REST API | `GET`, `GET /:id`, `POST`, `PUT`, `DELETE` pada `/api/books` dan `/api/members` |
| JavaScript | Fetch API, DOM manipulation, event listener, `async/await` di seluruh `frontend/js/script.js` |
| CSS | Responsive layout, Flexbox & Grid, hover effect, styling tombol |
| Validasi | Field wajib diisi, format email, tidak boleh kosong — lihat `backend/utils/validators.js` |

### Kreativitas (Nilai Tambahan)

- 🔍 Search (buku, anggota, peminjaman)
- 🧰 Filter (kategori, status peminjaman)
- 📄 Pagination (semua halaman list)
- 🌙 Dark mode
- 📤 Export CSV (buku, anggota, peminjaman)
- 🖼️ Upload gambar sampul buku
- 📊 Dashboard statistik
- ✨ Animasi (fade-in, badge status bergaya stempel)
- 🔔 Toast notification
- ⏳ Loading spinner
- 📱 Responsive mobile
- ⭐ Rating & ulasan buku

## Struktur Project

```
UAS-PemrogramanDasar-NIM-Nama/
├── backend/
│   ├── app.js                  # Entry point Express
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── db.js               # Koneksi MySQL
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── bookController.js
│   │   ├── memberController.js
│   │   ├── borrowingController.js
│   │   ├── ratingController.js
│   │   └── statsController.js
│   ├── models/
│   │   └── ratingModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookRoutes.js
│   │   ├── memberRoutes.js
│   │   ├── borrowingRoutes.js
│   │   ├── ratingRoutes.js
│   │   └── statsRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── utils/
│       └── validators.js
├── frontend/
│   ├── index.html, login.html, books.html, add-book.html,
│   │   members.html, add-member.html, borrow.html, borrowings.html
│   ├── css/
│   │   ├── style.css
│   │   └── ratings.css
│   ├── js/
│   │   ├── script.js
│   │   └── ratings.js
│   └── assets/
│       └── uploads/            # Sampul buku yang diunggah
├── database/
│   ├── database.sql            # Struktur + data awal
│   └── migrations/
│       └── add_book_ratings.sql
├── screenshots/
│   ├── dashboard.png
│   ├── form.png
│   └── database.png
├── README.md
├── .gitignore
└── LICENSE
```

## Cara Menjalankan Aplikasi

### 1. Clone repository

```bash
git clone [link repository Anda]
cd [nama-folder-repo]
```

### 2. Install dependency backend

```bash
cd backend
npm install
```

### 3. Import database

Buka phpMyAdmin (XAMPP) atau terminal, lalu import `database/database.sql`. File ini sudah berisi `CREATE DATABASE` dan seluruh `CREATE TABLE` beserta data awal, jadi **tidak perlu membuat tabel manual**.

```bash
mysql -u root -p < database/database.sql
```

Sesuaikan kredensial MySQL Anda di `backend/config/db.js` jika berbeda dari default (`root` / `root`).

### 4. Konfigurasi environment

```bash
cd backend
cp .env.example .env
```

Isi `SESSION_SECRET` di `.env` dengan string acak.

### 5. Jalankan server

```bash
npm start
```

Aplikasi dapat diakses di **http://localhost:3000**.

### 6. Login

| Role | Email | Password |
|---|---|---|
| Admin | `john.doe@example.com` | `1234` |
| Member | `jane.smith@example.com` | `1234` |

## Daftar Endpoint REST API

| Method | Endpoint | Deskripsi | Akses |
|---|---|---|---|
| GET | `/api/books` | List buku (support `search`, `category`, `page`, `limit`) | Login |
| GET | `/api/books/meta/categories` | Daftar kategori unik | Login |
| GET | `/api/books/:id` | Detail satu buku | Login |
| POST | `/api/books` | Tambah buku (dengan upload gambar) | Admin |
| PUT | `/api/books/:id` | Update buku | Admin |
| DELETE | `/api/books/:id` | Hapus buku | Admin |
| GET | `/api/members` | List anggota (support `search`, `page`, `limit`) | Admin |
| GET | `/api/members/:id` | Detail satu anggota | Admin |
| POST | `/api/members` | Tambah anggota | Admin |
| PUT | `/api/members/:id` | Update anggota | Admin |
| DELETE | `/api/members/:id` | Hapus anggota | Admin |
| GET | `/api/borrowings` | List peminjaman (support `search`, `status`, `page`, `limit`) | Login |
| PUT | `/api/borrowings/:id/accept` \| `/reject` \| `/return` | Proses peminjaman | Admin |
| GET | `/api/ratings/summary?bookIds=1,2,3` | Rata-rata rating banyak buku | Login |
| GET | `/api/ratings/book/:bookId` | Semua ulasan satu buku | Login |
| POST | `/api/ratings/book/:bookId` | Kirim/update rating | Member |
| DELETE | `/api/ratings/:id` | Hapus rating | Pemilik / Admin |
| GET | `/api/stats/dashboard` | Statistik ringkas dashboard | Login |
| POST | `/api/auth/login` \| `/logout` | Autentikasi sesi | Publik / Login |

## Screenshot Aplikasi

| Dashboard | Form | Database |
|---|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Form](screenshots/form.png) | ![Database](screenshots/database.png) |

## Link Repository GitHub

[https://github.com/username/UAS-PemrogramanDasar-NIM-Nama]

## Catatan

- Password di-hash dengan MD5 untuk kesederhanaan (ini proyek tugas kuliah, bukan sistem produksi — aplikasi nyata sebaiknya pakai `bcrypt`).
- `backend/node_modules/`, `backend/.env`, dan file log/cookie lokal sudah dikecualikan lewat `.gitignore`.
- Ganti nama folder root menjadi `UAS-PemrogramanDasar-<NIM>-<Nama>` sebelum push ke GitHub.
- **Sebelum submit:** lengkapi Nama/NIM/Link Repository di bagian atas file ini, dan tambahkan screenshot asli ke folder `screenshots/`.