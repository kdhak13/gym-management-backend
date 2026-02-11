const Equipment = require("../models/Equipment");

exports.addEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.create({ name: req.body.name });
    res.status(201).json(equipment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.startUsing = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);
    if (!equipment) return res.status(404).json({ msg: "Equipment not found" });

    if (equipment.inUseBy)
      return res.status(400).json({ msg: "Equipment already in use" });

    equipment.inUseBy = req.user.id;
    equipment.startTime = new Date();
    await equipment.save();

    res.json(equipment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.stopUsing = async (req, res) => {
  try {
    const equipment = await Equipment.findById(req.params.id);
    if (!equipment) return res.status(404).json({ msg: "Equipment not found" });

    equipment.inUseBy = null;
    equipment.startTime = null;
    await equipment.save();

    res.json(equipment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const equipments = await Equipment.find().populate("inUseBy", "name email");
    res.json(equipments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
