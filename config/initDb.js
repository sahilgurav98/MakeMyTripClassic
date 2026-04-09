const pool = require("./db");

async function ensureBookingsColumns() {
  const requiredColumns = [
    {
      name: "payment_status",
      sql: "ALTER TABLE bookings ADD COLUMN payment_status ENUM('Pending', 'Paid', 'Refund Pending', 'Refunded') NOT NULL DEFAULT 'Pending' AFTER booking_status"
    },
    {
      name: "payment_method",
      sql: "ALTER TABLE bookings ADD COLUMN payment_method VARCHAR(50) NULL AFTER payment_status"
    },
    {
      name: "payment_reference",
      sql: "ALTER TABLE bookings ADD COLUMN payment_reference VARCHAR(100) NULL AFTER payment_method"
    },
    {
      name: "paid_at",
      sql: "ALTER TABLE bookings ADD COLUMN paid_at DATETIME NULL AFTER payment_reference"
    },
    {
      name: "refund_status",
      sql: "ALTER TABLE bookings ADD COLUMN refund_status ENUM('Not Requested', 'Requested', 'Approved', 'Rejected', 'Processed') NOT NULL DEFAULT 'Not Requested' AFTER paid_at"
    },
    {
      name: "refund_reason",
      sql: "ALTER TABLE bookings ADD COLUMN refund_reason TEXT NULL AFTER refund_status"
    },
    {
      name: "refunded_at",
      sql: "ALTER TABLE bookings ADD COLUMN refunded_at DATETIME NULL AFTER refund_reason"
    }
  ];

  for (const column of requiredColumns) {
    const [rows] = await pool.query(
      `SELECT COLUMN_NAME
       FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = ?
       AND TABLE_NAME = 'bookings'
       AND COLUMN_NAME = ?`,
      [process.env.DB_NAME || "make_my_trip_clone", column.name]
    );

    if (rows.length === 0) {
      await pool.query(column.sql);
    }
  }

  await pool.query(
    `UPDATE bookings
     SET payment_status = COALESCE(payment_status, 'Pending'),
         refund_status = COALESCE(refund_status, 'Not Requested')`
  );
}

async function initializeDatabase() {
  await ensureBookingsColumns();
}

module.exports = {
  initializeDatabase
};
