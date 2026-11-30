const mongoose = require("mongoose");

const workshopSchema = new mongoose.Schema({
  title: String,
  description: String,
  startDate: Date,
  capacity: Number,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

module.exports = mongoose.model("Workshop", workshopSchema);
