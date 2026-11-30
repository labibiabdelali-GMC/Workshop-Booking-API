const express = require("express");

const app = express();
app.use(express.json());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/workshops", require("./routes/workshops"));
app.use("/api/bookings", require("./routes/bookings"));

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Error handler: turns Mongoose errors into clear HTTP responses
app.use((err, req, res, next) => {
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: err.message });
  }
  if (err.code === 11000) return res.status(409).json({ message: "Already exists" });
  if (err.type === "entity.parse.failed") return res.status(400).json({ message: "Invalid JSON" });
  console.error(err.message);
  res.status(500).json({ message: "Server error" });
});

module.exports = app;
