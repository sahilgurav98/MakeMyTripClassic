const express = require("express");
const { getFeaturedPackages, getPackagesByCategory } = require("../models/packageModel");
const asyncHandler = require("../utils/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(async (req, res) => {
  const featuredPackages = await getFeaturedPackages();
  res.render("index", {
    title: "Make My Trip Classic",
    featuredPackages
  });
}));

router.get("/services", asyncHandler(async (req, res) => {
  const category = req.query.category || "all";
  const packages = await getPackagesByCategory(category);

  res.render("services/list", {
    title: "Browse Travel Services",
    packages,
    category
  });
}));

router.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

module.exports = router;
