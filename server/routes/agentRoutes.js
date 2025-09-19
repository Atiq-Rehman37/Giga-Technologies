const express = require("express");
const Agent = require("../models/Agent");

const router = express.Router();

// CREATE
router.post("/agents", async (req, res) => {
  try {
    const { name, description, trainingData, status } = req.body;
    const agent = await Agent.create({
      name,
      description,
      trainingData,
      status,
    });
    res.status(201).json(agent);
  } catch (err) {
    res.status(500).json({ error: "Failed to create agent" });
  }
});

// READ ALL
router.get("/agents", async (_req, res) => {
  try {
    const agents = await Agent.find().sort({ createdAt: -1 });
    res.json(agents);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch agents" });
  }
});

// READ ONE
router.get("/agents/:id", async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);
    if (!agent) return res.status(404).json({ error: "Agent not found" });
    res.json(agent);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch agent" });
  }
});

// UPDATE
router.put("/agents/:id", async (req, res) => {
  try {
    const { name, description, trainingData, status } = req.body;
    const agent = await Agent.findByIdAndUpdate(
      req.params.id,
      { name, description, trainingData, status },
      { new: true, runValidators: true }
    );
    if (!agent) return res.status(404).json({ error: "Agent not found" });
    res.json(agent);
  } catch (err) {
    res.status(500).json({ error: "Failed to update agent" });
  }
});

// DELETE
router.delete("/agents/:id", async (req, res) => {
  try {
    const agent = await Agent.findByIdAndDelete(req.params.id);
    if (!agent) return res.status(404).json({ error: "Agent not found" });
    res.json({ message: "Agent deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete agent" });
  }
});

module.exports = router;
