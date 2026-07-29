<!--
  TEMPLATE README — sesuai "Ketentuan Pengumpulan UAS Praktik Pemrograman Dasar" (poin 4).
  Salin isi file ini ke README.md project Anda, lalu isi setiap bagian [dalam kurung siku].
  Semua 12 poin wajib di bawah ini HARUS ada — jangan dihapus bagiannya walau isinya singkat.
-->

# [Judul Aplikasi]
<!-- Contoh: Library Management System -->

## 👤 Identitas

- **Nama Mahasiswa:** [Nama lengkap Anda]
- **NIM:** [NIM Anda]
- **Kelas:** [Contoh: Teknologi Informasi / 2 Pagi]
- **Tema Proyek:** [Contoh: Library Management System]
- **Mata Kuliah:** Pemrograman Dasar — UAS Semester Genap 2025/2026

## 📄 Deskripsi Singkat

[Jelaskan dalam 2–4 kalimat: aplikasi ini tentang apa, masalah apa yang
diselesaikan, dan siapa penggunanya (misalnya admin & member).]

## 🛠️ Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3, JavaScript (Fetch API, DOM Manipulation, Event Listener, Async/Await)
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Library/Package tambahan:** [contoh: multer untuk upload gambar, express-session untuk auth, dll.]

## 📁 Struktur Project

```
UAS-PemrogramanDasar-NIM-Nama/
├── backend/
│   ├── app.js
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── ...
├── frontend/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── assets/
├── database/
│   └── database.sql
├── screenshots/
│   ├── dashboard.png
│   ├── form.png
│   └── database.png
├── README.md
├── .gitignore
└── LICENSE
```

<!-- Ganti isi tree di atas sesuai struktur folder project Anda yang sebenarnya
     jika ada tambahan folder/file lain. -->

## ▶️ Cara Menjalankan Aplikasi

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

### 3. Buat & import database

Buka phpMyAdmin (XAMPP) atau terminal MySQL, lalu import file
`database/database.sql`. File ini sudah berisi perintah `CREATE DATABASE`
dan seluruh `CREATE TABLE`, jadi tidak perlu membuat tabel manual.

```bash
mysql -u root -p < database/database.sql
```

### 4. Konfigurasi environment

```bash
cp .env.example .env
```

Sesuaikan isi `.env` (dan kredensial MySQL di `config/db.js` jika perlu).

### 5. Jalankan server

```bash
npm start
```

Aplikasi dapat diakses di: **http://localhost:3000**

### 6. Login

| Role | Email | Password |
|---|---|---|
| [Admin] | [email] | [password] |
| [Member] | [email] | [password] |

## 🔌 Daftar Endpoint REST API

| Method | Endpoint | Deskripsi | Akses |
|---|---|---|---|
| GET | `/api/[entitas]` | Ambil semua data | [siapa yang boleh akses] |
| GET | `/api/[entitas]/:id` | Ambil data berdasarkan ID | |
| POST | `/api/[entitas]` | Tambah data baru | |
| PUT | `/api/[entitas]/:id` | Update data | |
| DELETE | `/api/[entitas]/:id` | Hapus data | |
<!-- Tambahkan baris untuk setiap entitas & endpoint lain di aplikasi Anda -->

## 📸 Screenshot Aplikasi

| Dashboard | Form | Database |
|---|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Form](screenshots/form.png) | ![Database](screenshots/database.png) |

## 🔗 Link Repository GitHub

[https://github.com/username/UAS-PemrogramanDasar-NIM-Nama]
