// backend/middleware/auth.middleware.js

export const adminMiddleware = (req, res, next) => {
  // Assuming req.user is set after JWT verify
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ success: false, message: "Access denied" });
  }
};
