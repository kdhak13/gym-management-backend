const Attendance = require("../models/Attendance");

exports.checkIn = async (req, res) => {
  try {
    const record = await Attendance.create({
      user: req.user.id,
    });
    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.checkOut = async (req, res) => {
  try {
    const record = await Attendance.findOne({
      user: req.user.id,
      checkOut: null,
    });

    if (!record) return res.status(404).json({ msg: "No active session found" });

    record.checkOut = new Date();
    await record.save();

    res.json(record);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTodayAttendance = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const records = await Attendance.find({
      createdAt: { $gte: start },
    }).populate("user", "name email");

    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
