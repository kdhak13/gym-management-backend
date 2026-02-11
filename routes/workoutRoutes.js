const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createPlan,
  getMyPlans,
  deletePlan,
} = require("../controllers/workoutController");

router.post("/", auth, createPlan);
router.get("/", auth, getMyPlans);
router.delete("/:id", auth, deletePlan);

module.exports = router;
