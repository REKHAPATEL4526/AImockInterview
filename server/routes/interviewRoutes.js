const express = require("express");
const router = express.Router();
const Interview = require("../models/Interview");

// 💾 SAVE INTERVIEW
router.post("/save", async (req, res) => {
  try {
    const {
      userId,
      role,
      questions,
      answers,
      score,
      weakness,
    } = req.body;

    const interview = new Interview({
      userId,
      role,
      questions,
      answers,
      score,
      weakness,
    });

    await interview.save();

    res.json({ message: "Interview saved successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error saving interview" });
  }
});

// 📊 GET HISTORY
router.get("/:userId", async (req, res) => {
  try {
    const data = await Interview.find({
      userId: req.params.userId,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching history" });
  }
});

module.exports = router;