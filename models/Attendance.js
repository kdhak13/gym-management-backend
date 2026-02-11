const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  checkIn: { type: Date, default: Date.now },
  checkOut: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
