function requireAuth(req, res, next) {
  if (!req.session.user) {
    req.flash("error", "Please login to continue.");
    return res.redirect("/auth/login");
  }

  next();
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.session.user) {
      req.flash("error", "Please login to continue.");
      return res.redirect("/auth/login");
    }

    if (req.session.user.role !== role) {
      req.flash("error", "You are not allowed to access that page.");
      return res.redirect("/");
    }

    next();
  };
}

module.exports = {
  requireAuth,
  requireRole
};
