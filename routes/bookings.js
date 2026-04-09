const express = require("express");
const { requireRole } = require("../middleware/auth");
const { getPackageById } = require("../models/packageModel");
const {
  createBooking,
  getBookingByIdForUser,
  completeFakePayment,
  requestRefund
} = require("../models/bookingModel");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/new/:packageId", requireRole("customer"), asyncHandler(async (req, res) => {
  const travelPackage = await getPackageById(req.params.packageId);

  if (!travelPackage) {
    req.flash("error", "Selected travel option does not exist.");
    return res.redirect("/services");
  }

  res.render("bookings/new", {
    title: "Book Now",
    travelPackage
  });
}));

router.post("/new/:packageId", requireRole("customer"), asyncHandler(async (req, res) => {
  const travelPackage = await getPackageById(req.params.packageId);

  if (!travelPackage) {
    req.flash("error", "Selected travel option does not exist.");
    return res.redirect("/services");
  }

  const { travelDate, travellersCount, roomCount, specialRequest } = req.body;
  const travellers = Number(travellersCount || 1);
  const rooms = Number(roomCount || 1);
  const totalAmount = Number(travelPackage.price) * travellers;

  const bookingId = await createBooking({
    userId: req.session.user.id,
    packageId: travelPackage.id,
    bookingType: travelPackage.category,
    travelDate,
    travellersCount: travellers,
    roomCount: travelPackage.category === "hotel" ? rooms : 0,
    specialRequest,
    totalAmount,
    bookingStatus: "Pending",
    paymentStatus: "Pending",
    refundStatus: "Not Requested"
  });

  req.flash("success", "Booking created. Please complete the payment.");
  return res.redirect(`/bookings/${bookingId}/payment`);
}));

router.get("/:bookingId/payment", requireRole("customer"), asyncHandler(async (req, res) => {
  const booking = await getBookingByIdForUser(req.params.bookingId, req.session.user.id);

  if (!booking) {
    req.flash("error", "Booking not found.");
    return res.redirect("/dashboard/customer");
  }

  res.render("bookings/payment", {
    title: "Complete Payment",
    booking
  });
}));

router.post("/:bookingId/payment", requireRole("customer"), asyncHandler(async (req, res) => {
  const booking = await getBookingByIdForUser(req.params.bookingId, req.session.user.id);

  if (!booking) {
    req.flash("error", "Booking not found.");
    return res.redirect("/dashboard/customer");
  }

  if (booking.payment_status === "Paid") {
    req.flash("success", "Payment is already completed for this booking.");
    return res.redirect("/dashboard/customer");
  }

  const { paymentMethod } = req.body;
  await completeFakePayment(booking.id, paymentMethod || "Card");

  req.flash("success", "Payment completed successfully.");
  return res.redirect("/dashboard/customer");
}));

router.post("/:bookingId/refund", requireRole("customer"), asyncHandler(async (req, res) => {
  const booking = await getBookingByIdForUser(req.params.bookingId, req.session.user.id);

  if (!booking) {
    req.flash("error", "Booking not found.");
    return res.redirect("/dashboard/customer");
  }

  if (booking.payment_status !== "Paid") {
    req.flash("error", "Refund can only be requested after payment.");
    return res.redirect("/dashboard/customer");
  }

  if (booking.refund_status === "Requested" || booking.refund_status === "Approved" || booking.refund_status === "Processed") {
    req.flash("error", "Refund request is already in progress or completed.");
    return res.redirect("/dashboard/customer");
  }

  await requestRefund(booking.id, req.body.refundReason || "Customer requested refund.");

  req.flash("success", "Refund request sent successfully.");
  return res.redirect("/dashboard/customer");
}));

module.exports = router;
