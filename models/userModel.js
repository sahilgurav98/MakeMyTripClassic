const pool = require("../config/db");

async function findUserByEmail(email) {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
}

async function findUserById(id) {
  const [rows] = await pool.query(
    "SELECT id, full_name, email, phone, role, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
}

async function createUser({ fullName, email, phone, passwordHash, role }) {
  const [result] = await pool.query(
    "INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)",
    [fullName, email, phone, passwordHash, role]
  );

  return result.insertId;
}

async function getAllUsers() {
  const [rows] = await pool.query(
    "SELECT id, full_name, email, phone, role, created_at FROM users ORDER BY created_at DESC"
  );
  return rows;
}

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  getAllUsers
};
