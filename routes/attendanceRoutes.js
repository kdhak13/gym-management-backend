const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  checkIn,
  checkOut,
  getTodayAttendance,
} = require("../controllers/attendanceController");

router.post("/checkin", auth, checkIn);
router.post("/checkout", auth, checkOut);
router.get("/today", auth, getTodayAttendance);

module.exports = router;
