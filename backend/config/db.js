const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root", // Replace with your MySQL username
  password: process.env.DB_PASSWORD, // Replace with your MySQL password
  database: "library_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.on("error", (err) => {
  console.error("Database pool error:", err);
});

module.exports = pool.promise();
