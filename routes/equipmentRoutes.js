const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  addEquipment,
  startUsing,
  stopUsing,
  getAll,
} = require("../controllers/equipmentController");

router.post("/", auth, addEquipment);
router.get("/", auth, getAll);
router.post("/:id/start", auth, startUsing);
router.post("/:id/stop", auth, stopUsing);

module.exports = router;
