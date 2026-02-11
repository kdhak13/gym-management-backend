const WorkoutPlan = require("../models/WorkoutPlan");

exports.createPlan = async (req, res) => {
  try {
    const plan = await WorkoutPlan.create({
      ...req.body,
      user: req.user.id,
    });
    res.status(201).json(plan);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyPlans = async (req, res) => {
  try {
    const plans = await WorkoutPlan.find({ user: req.user.id });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletePlan = async (req, res) => {
  try {
    await WorkoutPlan.findByIdAndDelete(req.params.id);
    res.json({ msg: "Plan deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
