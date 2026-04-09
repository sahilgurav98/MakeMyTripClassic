const express = require("express");
const bcrypt = require("bcryptjs");
const { findUserByEmail, createUser } = require("../models/userModel");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/login", (req, res) => {
  res.render("auth/login", { title: "Login" });
});

router.get("/signup", (req, res) => {
  res.render("auth/signup", { title: "Customer Signup", role: "customer" });
});

router.get("/admin-signup", (req, res) => {
  res.render("auth/signup", { title: "Admin Signup", role: "admin" });
});

router.post("/signup", asyncHandler(async (req, res) => {
  const { fullName, email, phone, password, confirmPassword, role, adminCode } = req.body;

  if (!fullName || !email || !phone || !password || !confirmPassword || !role) {
    req.flash("error", "All fields are required.");
    return res.redirect(role === "admin" ? "/auth/admin-signup" : "/auth/signup");
  }

  if (password !== confirmPassword) {
    req.flash("error", "Passwords do not match.");
    return res.redirect(role === "admin" ? "/auth/admin-signup" : "/auth/signup");
  }

  if (role === "admin" && adminCode !== process.env.ADMIN_SIGNUP_CODE) {
    req.flash("error", "Invalid admin signup code.");
    return res.redirect("/auth/admin-signup");
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    req.flash("error", "Email already registered.");
    return res.redirect(role === "admin" ? "/auth/admin-signup" : "/auth/signup");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const userId = await createUser({
    fullName,
    email,
    phone,
    passwordHash,
    role
  });

  req.session.user = {
    id: userId,
    fullName,
    email,
    role
  };

  req.flash("success", `Welcome ${fullName}, your account has been created.`);
  return res.redirect(role === "admin" ? "/dashboard/admin" : "/dashboard/customer");
}));

router.post("/login", asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    req.flash("error", "Email and password are required.");
    return res.redirect("/auth/login");
  }

  const user = await findUserByEmail(email);
  if (!user) {
    req.flash("error", "Invalid login credentials.");
    return res.redirect("/auth/login");
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    req.flash("error", "Invalid login credentials.");
    return res.redirect("/auth/login");
  }

  req.session.user = {
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    role: user.role
  };

  req.flash("success", `Welcome back, ${user.full_name}.`);
  return res.redirect(user.role === "admin" ? "/dashboard/admin" : "/dashboard/customer");
}));

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

module.exports = router;
