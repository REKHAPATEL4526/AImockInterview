const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    userId: String,
    role: String,
    questions: Array,
    answers: Array,
    score: Number,
    weakness: Array,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Interview", interviewSchema);