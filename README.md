# Library Management System

> **Nama Mahasiswa:** _(isi nama lengkap Anda)_
> **NIM:** _(isi NIM Anda)_
> **Kelas:** Teknologi Informasi / 2 Pagi
> **Tema Proyek:** Library Management System (dipilih dari daftar tema Capstone Project)
> **Repository GitHub:** _(isi link repo Anda, contoh: https://github.com/username/UAS-PemrogramanDasar-23123456-BudiSantoso)_

Capstone project for **UAS Pemrograman Dasar** — Teknologi Informasi / 2 Pagi,
Universitas Insan Pembangunan Indonesia (Semester Genap 2025/2026).

A simple web-based library management application built with vanilla
HTML/CSS/JS on the frontend and Node.js + Express + MySQL on the backend,
following a REST API architecture.

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript (Fetch API, DOM Manipulation, Event Listeners, Async/Await)
- **Backend:** Node.js, Express.js
- **Database:** MySQL (via `mysql2`)
- **Auth:** `express-session` + `cookie-parser` (server-side session, MD5-hashed passwords)
- **File upload:** `multer` (book cover images)

## Features

### Wajib (core requirements)

| Requirement | Implementation |
|---|---|
| Database — 3+ related tables | `books`, `members`, `borrowings` (FK → books, members), `book_ratings` (FK → books, members) |
| Full CRUD on 2+ entities | **Books** and **Members** both have Create, Read, Update, Delete |
| REST API | `GET`, `GET /:id`, `POST`, `PUT`, `DELETE` on `/api/books` and `/api/members` |
| JavaScript | Fetch API, DOM manipulation, event listeners, `async/await` throughout `frontend/js/script.js` |
| CSS | Responsive layout, Flexbox & Grid, hover effects, styled buttons |
| Validation | Required fields, email format, no-empty-string checks — see `backend/utils/validators.js`, enforced server-side in the controllers |

### Kreativitas (bonus features)

- 🔍 Search (books, members, borrowings)
- 🧰 Filter (category, borrowing status)
- 📄 Pagination (all list pages)
- 🌙 Dark mode (persisted per browser)
- 📤 Export to CSV (books, members, borrowings)
- 🖼️ Book cover image upload
- 📊 Dashboard statistics (total books, members, active/pending/overdue loans)
- ✨ Animations (fade-in rows/cards, "stamped" status badges)
- 🔔 Toast notifications (replacing native `alert()`)
- ⏳ Loading spinner on network requests
- 📱 Responsive / mobile-friendly layout
- ⭐ Book ratings & reviews (members rate 1–5 stars + optional written review)

## Project Structure

```
UAS-PemrogramanDasar-NIM-Nama/          (rename to your own NIM & name before submitting)
├── backend/
│   ├── app.js                  # Express app entry point
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── db.js               # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js       # Login / logout / session
│   │   ├── bookController.js       # Book CRUD + search/filter
│   │   ├── memberController.js     # Member CRUD + search
│   │   ├── borrowingController.js  # Borrowing workflow (request/accept/reject/return)
│   │   ├── ratingController.js     # Book rating/review CRUD
│   │   └── statsController.js      # Dashboard statistics
│   ├── models/
│   │   └── ratingModel.js      # Data-access layer for ratings
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── bookRoutes.js
│   │   ├── memberRoutes.js
│   │   ├── borrowingRoutes.js
│   │   ├── ratingRoutes.js
│   │   └── statsRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js   # isAuthenticated / authorizeRole guards
│   └── utils/
│       └── validators.js       # Shared server-side validation helpers
├── frontend/
│   ├── index.html               # Dashboard
│   ├── login.html, books.html, add-book.html,
│   │   members.html, add-member.html,
│   │   borrow.html, borrowings.html   # One page per view
│   ├── css/
│   │   ├── style.css            # Shared design system
│   │   └── ratings.css          # Rating feature styles (kept separate)
│   ├── js/
│   │   ├── script.js            # Shared frontend logic (auth, CRUD, pagination, toasts...)
│   │   └── ratings.js           # Rating feature logic (kept separate)
│   └── assets/
│       └── uploads/             # Uploaded book cover images
├── database/
│   ├── database.sql             # Full schema + seed data
│   └── migrations/
│       └── add_book_ratings.sql # Standalone migration for the ratings feature
├── screenshots/
│   ├── dashboard.png
│   ├── form.png
│   └── database.png
├── README.md
├── .gitignore
└── LICENSE
```

> The backend serves the `frontend/` folder as static files and also exposes
> the `/api/*` REST endpoints, so the whole app still runs from a single
> `npm start` inside `backend/` — see **Getting Started** below.

## Database Schema

- **books** — `id, title, author, category, description, stock, image_path`
- **members** — `id, name, email, phone, password, role (admin/member)`
- **borrowings** — `id, book_id → books.id, member_id → members.id, borrow_date, return_date, status (requested/borrowed/returned/rejected), duration_days`
- **book_ratings** — `id, book_id → books.id, member_id → members.id, rating (1-5), review, created_at, updated_at` — one rating per member per book (unique constraint, upsert on re-submit)

## Getting Started

### 1. Prerequisites

- Node.js (v18+ recommended)
- MySQL server running locally

### 2. Install dependencies

```bash
cd backend
npm install
```

### 3. Set up the database

Create the database and import the schema + seed data:

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS library_db;"
mysql -u root -p library_db < database/database.sql
```

Then open `backend/config/db.js` and update the `user` / `password` fields to
match your local MySQL credentials (defaults to `root` / `root`).

### 4. Configure environment variables

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and set a random `SESSION_SECRET`.

### 5. Run the app

```bash
cd backend
npm start
```

The app will be available at **http://localhost:3000** (the backend also
serves everything in `frontend/` as static files, so there's nothing else to
start separately).

### 6. Log in

Seeded accounts (password for all of them is **`1234`**):

| Role | Email | Password |
|---|---|---|
| Admin | `john.doe@example.com` | `1234` |
| Member | `jane.smith@example.com` | `1234` |

## REST API Overview

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/books` | List books (supports `search`, `category`, `page`, `limit`) | Logged in |
| GET | `/api/books/meta/categories` | Distinct book categories | Logged in |
| GET | `/api/books/:id` | Get one book | Logged in |
| POST | `/api/books` | Create a book (with image upload) | Admin |
| PUT | `/api/books/:id` | Update a book | Admin |
| DELETE | `/api/books/:id` | Delete a book | Admin |
| GET | `/api/members` | List members (supports `search`, `page`, `limit`) | Admin |
| GET | `/api/members/:id` | Get one member | Admin |
| POST | `/api/members` | Create a member | Admin |
| PUT | `/api/members/:id` | Update a member | Admin |
| DELETE | `/api/members/:id` | Delete a member | Admin |
| GET | `/api/borrowings` | List borrowings (supports `search`, `status`, `page`, `limit`) | Logged in |
| PUT | `/api/borrowings/:id/accept` \| `/reject` \| `/return` | Process a loan | Admin |
| GET | `/api/ratings/summary?bookIds=1,2,3` | Bulk average rating per book | Logged in |
| GET | `/api/ratings/book/:bookId` | All reviews for a book | Logged in |
| POST | `/api/ratings/book/:bookId` | Submit/update your rating | Member |
| DELETE | `/api/ratings/:id` | Delete a rating | Owner / Admin |
| GET | `/api/stats/dashboard` | Dashboard summary statistics | Logged in |
| POST | `/api/auth/login` \| `/logout` | Session auth | Public / Logged in |

## Screenshots

> Replace these with your own screenshots after running the app — see
> `screenshots/README.md` for exactly what to capture.

| Dashboard | Form | Database |
|---|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Form](screenshots/form.png) | ![Database](screenshots/database.png) |

## Notes

- Passwords are hashed with MD5 for simplicity (this is a coursework project,
  not a production system — a real app should use `bcrypt`).
- `backend/node_modules/`, `backend/.env`, and local log/cookie files are
  excluded via `.gitignore` — run `npm install` inside `backend/` after cloning.
- Rename the root folder to `UAS-PemrogramanDasar-<NIM>-<Nama>` (per the
  assignment's required repo naming) before pushing to GitHub.
- **Before submitting:** fill in your Nama/NIM/Repository link at the top of
  this file, and add real screenshots to `screenshots/` — see
  `screenshots/README.md` for the expected filenames.
