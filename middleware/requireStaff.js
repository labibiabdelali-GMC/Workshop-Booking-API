const User = require("../models/User");

// Use after auth: loads the role from the database (never from the request)
module.exports = async (req, res, next) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: "Not authenticated" });
  if (user.role !== 1) return res.status(403).json({ message: "Staff only" });
  next();
};
