const pool = require("../config/db");

async function createBooking(data) {
  const [result] = await pool.query(
    `INSERT INTO bookings
    (user_id, package_id, booking_type, travel_date, travellers_count, room_count, special_request, total_amount, booking_status, payment_status, refund_status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      data.userId,
      data.packageId,
      data.bookingType,
      data.travelDate,
      data.travellersCount,
      data.roomCount,
      data.specialRequest,
      data.totalAmount,
      data.bookingStatus,
      data.paymentStatus,
      data.refundStatus
    ]
  );

  return result.insertId;
}

async function getBookingByIdForUser(bookingId, userId) {
  const [rows] = await pool.query(
    `SELECT
       b.*,
       COALESCE(b.payment_status, 'Pending') AS payment_status,
       COALESCE(b.refund_status, 'Not Requested') AS refund_status,
       p.title,
       p.source_city,
       p.destination_city,
       p.image_url,
       p.duration_label
     FROM bookings b
     JOIN travel_packages p ON b.package_id = p.id
     WHERE b.id = ? AND b.user_id = ?`,
    [bookingId, userId]
  );

  return rows[0];
}

async function getBookingById(bookingId) {
  const [rows] = await pool.query("SELECT * FROM bookings WHERE id = ?", [bookingId]);
  return rows[0];
}

async function getBookingsByUser(userId) {
  const [rows] = await pool.query(
    `SELECT
       b.*,
       COALESCE(b.payment_status, 'Pending') AS payment_status,
       COALESCE(b.refund_status, 'Not Requested') AS refund_status,
       p.title,
       p.source_city,
       p.destination_city,
       p.image_url
     FROM bookings b
     JOIN travel_packages p ON b.package_id = p.id
     WHERE b.user_id = ?
     ORDER BY b.created_at DESC`,
    [userId]
  );
  return rows;
}

async function getAllBookings() {
  const [rows] = await pool.query(
    `SELECT
       b.*,
       COALESCE(b.payment_status, 'Pending') AS payment_status,
       COALESCE(b.refund_status, 'Not Requested') AS refund_status,
       u.full_name,
       u.email,
       p.title,
       p.category
     FROM bookings b
     JOIN users u ON b.user_id = u.id
     JOIN travel_packages p ON b.package_id = p.id
     ORDER BY b.created_at DESC`
  );
  return rows;
}

async function getDashboardCounts() {
  const [[users]] = await pool.query("SELECT COUNT(*) AS totalUsers FROM users WHERE role = 'customer'");
  const [[admins]] = await pool.query("SELECT COUNT(*) AS totalAdmins FROM users WHERE role = 'admin'");
  const [[packages]] = await pool.query("SELECT COUNT(*) AS totalPackages FROM travel_packages");
  const [[bookings]] = await pool.query("SELECT COUNT(*) AS totalBookings FROM bookings");

  return {
    totalUsers: users.totalUsers,
    totalAdmins: admins.totalAdmins,
    totalPackages: packages.totalPackages,
    totalBookings: bookings.totalBookings
  };
}

async function updateBookingStatus(id, status) {
  await pool.query("UPDATE bookings SET booking_status = ? WHERE id = ?", [status, id]);
}

async function completeFakePayment(id, paymentMethod) {
  const paymentReference = `PAY-${Date.now()}-${Math.floor(Math.random() * 900 + 100)}`;

  await pool.query(
    `UPDATE bookings
     SET payment_status = 'Paid',
         booking_status = 'Confirmed',
         payment_method = ?,
         payment_reference = ?,
         paid_at = NOW()
     WHERE id = ?`,
    [paymentMethod, paymentReference, id]
  );
}

async function requestRefund(id, refundReason) {
  await pool.query(
    `UPDATE bookings
     SET refund_status = 'Requested',
         payment_status = 'Refund Pending',
         refund_reason = ?
     WHERE id = ?`,
    [refundReason, id]
  );
}

async function updateRefundStatus(id, refundStatus) {
  let paymentStatus = "Refund Pending";

  if (refundStatus === "Processed") {
    paymentStatus = "Refunded";
  } else if (refundStatus === "Rejected") {
    paymentStatus = "Paid";
  }

  await pool.query(
    `UPDATE bookings
     SET refund_status = ?,
         payment_status = ?,
         refunded_at = CASE WHEN ? = 'Processed' THEN NOW() ELSE refunded_at END
     WHERE id = ?`,
    [refundStatus, paymentStatus, refundStatus, id]
  );
}

async function issueRefund(id) {
  await pool.query(
    `UPDATE bookings
     SET refund_status = 'Processed',
         payment_status = 'Refunded',
         booking_status = 'Cancelled',
         refunded_at = NOW()
     WHERE id = ?`,
    [id]
  );
}

module.exports = {
  createBooking,
  getBookingByIdForUser,
  getBookingById,
  getBookingsByUser,
  getAllBookings,
  getDashboardCounts,
  updateBookingStatus,
  completeFakePayment,
  requestRefund,
  updateRefundStatus,
  issueRefund
};
