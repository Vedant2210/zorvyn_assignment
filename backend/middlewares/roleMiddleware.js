// Middleware for handling roles
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: `Access denied. Requires one of [${roles.join(', ')}] roles.` });
    }
    next();
  };
};

module.exports = { requireRole };
