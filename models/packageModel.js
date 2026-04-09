const pool = require("../config/db");

async function getFeaturedPackages() {
  const [rows] = await pool.query(
    "SELECT * FROM travel_packages ORDER BY created_at DESC LIMIT 8"
  );
  return rows;
}

async function getPackagesByCategory(category) {
  if (!category || category === "all") {
    const [rows] = await pool.query(
      "SELECT * FROM travel_packages ORDER BY category, title"
    );
    return rows;
  }

  const [rows] = await pool.query(
    "SELECT * FROM travel_packages WHERE category = ? ORDER BY title",
    [category]
  );
  return rows;
}

async function getPackageById(id) {
  const [rows] = await pool.query("SELECT * FROM travel_packages WHERE id = ?", [id]);
  return rows[0];
}

async function getAllPackages() {
  const [rows] = await pool.query(
    "SELECT * FROM travel_packages ORDER BY created_at DESC"
  );
  return rows;
}

async function createPackage(data) {
  const [result] = await pool.query(
    `INSERT INTO travel_packages
    (category, title, source_city, destination_city, description, price, seats_available, image_url, duration_label)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.category,
      data.title,
      data.sourceCity,
      data.destinationCity,
      data.description,
      data.price,
      data.seatsAvailable,
      data.imageUrl,
      data.durationLabel
    ]
  );

  return result.insertId;
}

async function deletePackage(id) {
  await pool.query("DELETE FROM travel_packages WHERE id = ?", [id]);
}

module.exports = {
  getFeaturedPackages,
  getPackagesByCategory,
  getPackageById,
  getAllPackages,
  createPackage,
  deletePackage
};
