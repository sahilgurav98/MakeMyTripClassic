const express = require("express");
const { requireRole } = require("../middleware/auth");
const { createPackage, deletePackage } = require("../models/packageModel");
const { updateBookingStatus, issueRefund } = require("../models/bookingModel");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.post("/packages", requireRole("admin"), asyncHandler(async (req, res) => {
  const {
    category,
    title,
    sourceCity,
    destinationCity,
    description,
    price,
    seatsAvailable,
    imageUrl,
    durationLabel
  } = req.body;

  await createPackage({
    category,
    title,
    sourceCity,
    destinationCity,
    description,
    price,
    seatsAvailable,
    imageUrl,
    durationLabel
  });

  req.flash("success", "Travel package added.");
  res.redirect("/dashboard/admin");
}));

router.post("/packages/:id/delete", requireRole("admin"), asyncHandler(async (req, res) => {
  await deletePackage(req.params.id);
  req.flash("success", "Travel package deleted.");
  res.redirect("/dashboard/admin");
}));

router.post("/bookings/:id/status", requireRole("admin"), asyncHandler(async (req, res) => {
  await updateBookingStatus(req.params.id, req.body.bookingStatus);
  req.flash("success", "Booking status updated.");
  res.redirect("/dashboard/admin");
}));

router.post("/bookings/:id/refund", requireRole("admin"), asyncHandler(async (req, res) => {
  await issueRefund(req.params.id);
  req.flash("success", "Refund issued successfully.");
  res.redirect("/dashboard/admin");
}));

module.exports = router;
