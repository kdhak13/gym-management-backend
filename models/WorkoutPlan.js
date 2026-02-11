const mongoose = require("mongoose");

const workoutPlanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  exercises: [
    {
      name: String,
      sets: Number,
      reps: Number,
      rest: String,
    },
  ],
  frequency: { type: String, enum: ["daily", "weekly"], default: "daily" },
}, { timestamps: true });

module.exports = mongoose.model("WorkoutPlan", workoutPlanSchema);
