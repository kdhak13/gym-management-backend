const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  inUseBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  startTime: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model("Equipment", equipmentSchema);
