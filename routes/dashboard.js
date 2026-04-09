const express = require("express");
const { requireRole } = require("../middleware/auth");
const { getBookingsByUser, getAllBookings, getDashboardCounts } = require("../models/bookingModel");
const { getAllPackages } = require("../models/packageModel");
const { getAllUsers, findUserById } = require("../models/userModel");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/customer", requireRole("customer"), asyncHandler(async (req, res) => {
  const user = await findUserById(req.session.user.id);
  const bookings = await getBookingsByUser(req.session.user.id);

  res.render("dashboard/customer", {
    title: "Customer Dashboard",
    user,
    bookings
  });
}));

router.get("/admin", requireRole("admin"), asyncHandler(async (req, res) => {
  const [counts, bookings, users, packages] = await Promise.all([
    getDashboardCounts(),
    getAllBookings(),
    getAllUsers(),
    getAllPackages()
  ]);

  res.render("dashboard/admin", {
    title: "Admin Dashboard",
    counts,
    bookings,
    users,
    packages
  });
}));

module.exports = router;
