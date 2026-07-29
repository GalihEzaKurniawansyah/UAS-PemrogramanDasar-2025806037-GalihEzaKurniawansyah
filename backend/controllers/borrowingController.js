const db = require("../config/db");

// Get all borrowings with book and member details and pagination
exports.getAllBorrowings = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;
  const search = (req.query.search || "").trim();
  const status = (req.query.status || "").trim();

  const userRole = req.session.user.role;
  const userId = req.session.user.id;

  console.log(
    `[borrowingController.js] getAllBorrowings called (Role: ${userRole}, ID: ${userId}, Page: ${page}, Limit: ${limit}, Search: "${search}", Status: "${status}")`,
  );

  try {
    const conditions = [];
    const queryParams = [];

    // Filter untuk member: hanya lihat peminjaman sendiri
    if (userRole === "member") {
      conditions.push("bor.member_id = ?");
      queryParams.push(userId);
    }

    // Filter pencarian berdasarkan judul buku atau nama member
    if (search) {
      conditions.push("(b.title LIKE ? OR m.name LIKE ?)");
      queryParams.push(`%${search}%`, `%${search}%`);
    }

    // Filter berdasarkan status peminjaman
    if (status) {
      conditions.push("bor.status = ?");
      queryParams.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

    // 1. Get total number of borrowings for pagination info (dengan filter)
    const countQuery = `
            SELECT COUNT(*) AS total
            FROM borrowings bor
            JOIN books b ON bor.book_id = b.id
            JOIN members m ON bor.member_id = m.id
            ${whereClause}
        `;
    const [countRows] = await db.query(countQuery, queryParams);
    const totalRecords = countRows[0].total;
    const totalPages = Math.ceil(totalRecords / limit);

    // 2. Get paginated borrowings with JOINs (dengan filter)
    let queryStr = `
            SELECT
                bor.id,
                b.title AS book_title,
                m.name AS member_name,
                bor.borrow_date,
                bor.return_date,
                bor.status,
                bor.duration_days
            FROM borrowings bor
            JOIN books b ON bor.book_id = b.id
            JOIN members m ON bor.member_id = m.id
            ${whereClause}
            ORDER BY bor.borrow_date DESC
            LIMIT ? OFFSET ?
        `;

    // Tambahkan limit dan offset ke parameter query
    const finalQueryParams = [...queryParams, limit, offset];

    console.log("[borrowingController.js] Executing queryStr:", queryStr);
    const [rows] = await db.query(queryStr, finalQueryParams);
    console.log("[borrowingController.js] Borrowings fetched:", rows.length);

    res.json({
      data: rows,
      pagination: {
        page: page,
        limit: limit,
        totalRecords: totalRecords,
        totalPages: totalPages,
      },
    });
  } catch (error) {
    console.error("[borrowingController.js] Error fetching borrowings:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Request a book borrowing (for members) - Modified to use 'requested' status and duration, with policy check
exports.requestBorrowing = async (req, res) => {
  // PERINGATAN KEAMANAN: Mengambil memberId dari body request sangat tidak aman.
  // Seharusnya diambil dari session yang aman. Ini dilakukan hanya untuk memenuhi permintaan pengguna.
  const { book_id, bookId, member_id, memberId, duration } = req.body;

  const bookIdToUse = book_id || bookId;
  const memberIdToUse = member_id || memberId;
  const durationToUse = parseInt(duration);

  console.log(`[borrowingController.js] requestBorrowing called (UNSAFE MODE).`);

  if (!bookIdToUse || !memberIdToUse) {
    return res.status(400).json({ error: "Book ID and Member ID are required in payload." });
  }

  if (isNaN(durationToUse) || durationToUse <= 0) {
    return res.status(400).json({ error: "Invalid duration. Must be a positive integer." });
  }

  try {
    // 1. Cek apakah buku ada
    const [bookRows] = await db.query("SELECT id FROM books WHERE id = ?", [bookIdToUse]);
    if (bookRows.length === 0) {
      return res.status(404).json({ error: "Book not found." });
    }

    // 2. POLICY CHECK: Cek apakah member sudah memiliki peminjaman aktif (requested atau borrowed)
    const [activeBorrowings] = await db.query(
      "SELECT id FROM borrowings WHERE member_id = ? AND status IN (?, ?)",
      [memberIdToUse, "requested", "borrowed"],
    );

    if (activeBorrowings.length > 0) {
      return res
        .status(400)
        .json({
          message:
            "Policy Violation: You already have an active borrowing request or a borrowed book. Please return it first.",
        });
    }

    // 3. Tambahkan record peminjaman dengan status 'requested' dan duration_days
    await db.query(
      `INSERT INTO borrowings
    (book_id, borrow_date, member_id, status, duration_days)
    VALUES (?, ?, ?, ?, ?)`,
      [bookIdToUse, new Date(), memberIdToUse, "requested", durationToUse],
    );

    res
      .status(201)
      .json({
        message: "Borrowing request submitted successfully. Please wait for admin approval.",
      });
  } catch (error) {
    console.error("Error requesting borrowing:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Add a new borrowing record (with stock check policy and member policy) - For Admin
exports.addBorrowing = async (req, res) => {
  const { book_id, member_id, duration } = req.body;
  const durationToUse = parseInt(duration);

  if (!book_id || !member_id) {
    return res.status(400).json({ error: "Book ID and Member ID are required." });
  }

  if (isNaN(durationToUse) || durationToUse <= 0) {
    return res.status(400).json({ error: "Invalid duration. Must be a positive integer." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // 1. POLICY CHECK: Cek apakah member sudah memiliki peminjaman aktif (requested atau borrowed)
    const [activeBorrowings] = await connection.query(
      "SELECT id FROM borrowings WHERE member_id = ? AND status IN (?, ?)",
      [member_id, "requested", "borrowed"],
    );

    if (activeBorrowings.length > 0) {
      await connection.rollback();
      return res
        .status(400)
        .json({
          message:
            "Policy Violation: This member already has an active borrowing request or a borrowed book.",
        });
    }

    // 2. Cek stok buku (gunakan FOR UPDATE untuk lock row agar tidak ada race condition)
    const [bookRows] = await connection.query("SELECT stock FROM books WHERE id = ? FOR UPDATE", [
      book_id,
    ]);

    if (bookRows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: "Book not found." });
    }

    const book = bookRows[0];
    if (book.stock <= 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Book is out of stock." });
    }

    // 3. Kurangi stok buku
    await connection.query("UPDATE books SET stock = stock - 1 WHERE id = ?", [book_id]);

    // 4. Tambahkan record peminjaman dengan status 'borrowed', borrow_date, dan return_date
    await connection.query(
      "INSERT INTO borrowings (book_id, member_id, borrow_date, return_date, status, duration_days) VALUES (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL ? DAY), ?, ?)",
      [book_id, member_id, durationToUse, "borrowed", durationToUse],
    );

    await connection.commit();
    res.status(201).json({ message: "Book borrowed successfully." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Error creating borrowing:", error);
    res.status(500).json({ error: "Internal Server Error" });
  } finally {
    if (connection) connection.release();
  }
};

// Accept a borrowing request (for admin)
exports.acceptBorrowing = async (req, res) => {
  const { id } = req.params; // Borrowing ID

  if (!id) {
    return res.status(400).json({ error: "Borrowing ID is required." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // 1. Cek status peminjaman dan dapatkan book_id serta duration_days (gunakan FOR UPDATE)
    const [borrowingRows] = await connection.query(
      "SELECT book_id, status, duration_days FROM borrowings WHERE id = ? FOR UPDATE",
      [id],
    );

    if (borrowingRows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: "Borrowing record not found." });
    }

    const borrowing = borrowingRows[0];
    if (borrowing.status !== "requested") {
      await connection.rollback();
      return res.status(400).json({ message: 'This borrowing is not in "requested" status.' });
    }

    const book_id = borrowing.book_id;
    const duration_days = borrowing.duration_days;

    if (!duration_days || duration_days <= 0) {
      await connection.rollback();
      return res.status(400).json({ error: "Invalid duration associated with this request." });
    }

    // 2. Cek stok buku (gunakan FOR UPDATE)
    const [bookRows] = await connection.query("SELECT stock FROM books WHERE id = ? FOR UPDATE", [
      book_id,
    ]);
    if (bookRows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: "Book not found associated with this request." });
    }

    const book = bookRows[0];
    if (book.stock <= 0) {
      await connection.rollback();
      return res.status(400).json({ message: "Book is out of stock. Cannot accept request." });
    }

    // 3. Kurangi stok buku
    await connection.query("UPDATE books SET stock = stock - 1 WHERE id = ?", [book_id]);

    // 4. Update status peminjaman menjadi 'borrowed', set borrow_date, dan hitung return_date
    await connection.query(
      "UPDATE borrowings SET status = ?, borrow_date = CURDATE(), return_date = DATE_ADD(CURDATE(), INTERVAL ? DAY) WHERE id = ?",
      ["borrowed", duration_days, id],
    );

    await connection.commit();
    res.status(200).json({ message: "Borrowing request accepted successfully." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Error accepting borrowing:", error);
    res.status(500).json({ error: "Internal Server Error" });
  } finally {
    if (connection) connection.release();
  }
};

// Reject a borrowing request (for admin)
exports.rejectBorrowing = async (req, res) => {
  const { id } = req.params; // Borrowing ID

  if (!id) {
    return res.status(400).json({ error: "Borrowing ID is required." });
  }

  try {
    // 1. Cek status peminjaman
    const [borrowingRows] = await db.query("SELECT status FROM borrowings WHERE id = ?", [id]);

    if (borrowingRows.length === 0) {
      return res.status(404).json({ error: "Borrowing record not found." });
    }

    const borrowing = borrowingRows[0];
    if (borrowing.status !== "requested") {
      return res.status(400).json({ message: 'This borrowing is not in "requested" status.' });
    }

    // 2. Update status peminjaman menjadi 'rejected'
    await db.query("UPDATE borrowings SET status = ? WHERE id = ?", ["rejected", id]);

    res.status(200).json({ message: "Borrowing request rejected successfully." });
  } catch (error) {
    console.error("Error rejecting borrowing:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Return a borrowed book
exports.returnBook = async (req, res) => {
  const { id } = req.params; // Borrowing ID

  if (!id) {
    return res.status(400).json({ error: "Borrowing ID is required." });
  }

  let connection;
  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    // 1. Cek status peminjaman dan dapatkan book_id (gunakan FOR UPDATE)
    const [borrowingRows] = await connection.query(
      "SELECT book_id, return_date FROM borrowings WHERE id = ? FOR UPDATE",
      [id],
    );

    if (borrowingRows.length === 0) {
      await connection.rollback();
      return res.status(404).json({ error: "Borrowing record not found." });
    }

    const borrowing = borrowingRows[0];
    if (borrowing.return_date !== null) {
      await connection.rollback();
      return res.status(400).json({ message: "Book is already returned." });
    }

    const book_id = borrowing.book_id;

    // 2. Update return_date dan status di tabel borrowings
    await connection.query(
      "UPDATE borrowings SET return_date = CURDATE(), status = ? WHERE id = ?",
      ["returned", id],
    );

    // 3. Tambah stok buku di tabel books
    await connection.query("UPDATE books SET stock = stock + 1 WHERE id = ?", [book_id]);

    await connection.commit();
    res.status(200).json({ message: "Book returned successfully." });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error("Error returning book:", error);
    res.status(500).json({ error: "Internal Server Error" });
  } finally {
    if (connection) connection.release();
  }
};
