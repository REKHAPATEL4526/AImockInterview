const express = require("express");
const router = express.Router();

router.post("/generate-questions", (req, res) => {
  const { resumeText, role, experience } = req.body;

  const text = (resumeText || "").toLowerCase();

  let skills = [];

  // 🔍 Skill detection (basic NLP logic)
  if (text.includes("react")) skills.push("React");
  if (text.includes("node")) skills.push("Node.js");
  if (text.includes("express")) skills.push("Express");
  if (text.includes("mongo")) skills.push("MongoDB");
  if (text.includes("javascript")) skills.push("JavaScript");
  if (text.includes("html")) skills.push("HTML");
  if (text.includes("css")) skills.push("CSS");

  let questions = [];

  // 🟢 HR QUESTIONS
  const hrQuestions = [
    "Tell me about yourself",
    "What are your strengths?",
    "What is your weakness?",
    "Why should we hire you?",
    "Have you done any internship?",
  ];

  // 🟡 ROLE BASED QUESTIONS
  const roleQuestions = [
    `Why do you want to work as a ${role}?`,
    `What challenges do you expect in ${role} development?`,
  ];

  // 🔵 SKILL BASED QUESTIONS (MOST IMPORTANT)
  const skillQuestions = skills.map((skill) => {
    return `Explain your experience with ${skill} in your projects`;
  });

  // 🟣 PROJECT BASED QUESTIONS
  const projectQuestions = [
    "Explain your best project from your resume",
    "What was the most difficult bug you solved?",
    "How did you design your project architecture?",
  ];

  // 🔥 MERGE ALL
  questions = [
    ...hrQuestions,
    ...roleQuestions,
    ...skillQuestions,
    ...projectQuestions,
  ];

  // shuffle (random order)
  questions = questions.sort(() => Math.random() - 0.5);

  res.json({ questions });
});

module.exports = router;