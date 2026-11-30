const Booking = require("../models/Booking");

// GET /api/bookings/mine - signed-in member
exports.mine = async (req, res) => {
  res.json(await Booking.find({ user: req.userId }));
};

// DELETE /api/bookings/:id - only the owner can cancel
exports.cancel = async (req, res) => {
  const booking = await Booking.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  res.json({ message: "Booking cancelled" });
};
