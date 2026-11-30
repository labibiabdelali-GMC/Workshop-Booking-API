const Workshop = require("../models/Workshop");
const Booking = require("../models/Booking");

// GET /api/workshops - public
exports.list = async (req, res) => {
  res.json(await Workshop.find());
};

// POST /api/workshops - staff only
exports.create = async (req, res) => {
  const workshop = await Workshop.create({ ...req.body, createdBy: req.userId });
  res.status(201).json(workshop);
};

// PATCH /api/workshops/:id - only the staff member who created it
exports.update = async (req, res) => {
  const workshop = await Workshop.findOneAndUpdate(
    { _id: req.params.id, createdBy: req.userId },
    req.body,
    { new: true }
  );
  if (!workshop) return res.status(404).json({ message: "Workshop not found" });
  res.json(workshop);
};

// DELETE /api/workshops/:id - only the staff member who created it
exports.remove = async (req, res) => {
  const workshop = await Workshop.findOneAndDelete({ _id: req.params.id, createdBy: req.userId });
  if (!workshop) return res.status(404).json({ message: "Workshop not found" });
  res.json({ message: "Workshop deleted" });
};

// POST /api/workshops/:id/bookings - signed-in member
exports.book = async (req, res) => {
  const booking = await Booking.create({ workshop: req.params.id, user: req.userId });
  res.status(201).json(booking);
};
