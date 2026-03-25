const adminMiddleware = (req, res, next) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ success: false, message: "Access denied, admins only" });
    }
    next();
  } catch (error) {
    return res.status(403).json({ success: false, message: "Access denied" });
  }
};

export default adminMiddleware;