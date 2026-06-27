import { useState, useEffect } from "react";
import axios from "axios";

const InterviewSession = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [report, setReport] = useState(null);

  useEffect(() => {
    loadQuestion();
  }, []);

  // 🎯 LOAD QUESTION (Resume based / fallback)
  const loadQuestion = () => {
    const questions =
      JSON.parse(localStorage.getItem("aiQuestions")) || [];

    const fallback = [
      "Tell me about yourself",
      "Explain your biggest project",
      "Why should we hire you?",
      "What are your strengths?",
    ];

    const all = questions.length ? questions : fallback;

    const random = all[Math.floor(Math.random() * all.length)];

    setQuestion(random);
  };

  // 🧠 AI ANALYZER
  const analyzeAnswer = (text) => {
    const lower = text.toLowerCase();

    let communication = 0;
    let technical = 0;
    let confidence = 0;

    // Communication
    if (text.length > 80) communication += 2;
    if (text.length > 150) communication += 2;
    if (lower.includes("because")) communication += 1;

    // Technical
    if (lower.includes("react")) technical += 2;
    if (lower.includes("node")) technical += 2;
    if (lower.includes("api")) technical += 1;
    if (lower.includes("project")) technical += 2;

    // Confidence
    if (text.length > 100) confidence += 2;
    if (lower.includes("example")) confidence += 2;

    const total = communication + technical + confidence;

    let feedbackText = "";
    let weakness = [];

    if (communication < 3) weakness.push("Communication");
    if (technical < 3) weakness.push("Technical Skills");
    if (confidence < 3) weakness.push("Confidence");

    if (total >= 7) {
      feedbackText = "Excellent performance 👍";
    } else if (total >= 5) {
      feedbackText = "Good but needs improvement";
    } else {
      feedbackText = "Needs more practice";
    }

    return {
      total,
      communication,
      technical,
      confidence,
      feedbackText,
      weakness,
    };
  };

  // 💾 SAVE TO BACKEND
  const saveInterview = async (result) => {
    try {
      await axios.post("http://localhost:5000/api/interview/save", {
        userId: JSON.parse(localStorage.getItem("user"))?.email,
        role: "Full Stack",
        questions: [question],
        answers: [answer],
        score: result.total,
        weakness: result.weakness,
      });
    } catch (err) {
      console.log("Save error:", err);
    }
  };

  // 📊 SUBMIT ANSWER
  const submitAnswer = () => {
    const result = analyzeAnswer(answer);

    setScore(result.total);
    setFeedback(result.feedbackText);
    setReport(result);

    saveInterview(result); // 🔥 SAVE TO DB
  };

  // 🔁 NEXT QUESTION (FOLLOW-UP LOGIC)
  const nextQuestion = () => {
    const lower = answer.toLowerCase();

    if (lower.includes("project")) {
      setQuestion("What was the biggest challenge in your project?");
    } else if (lower.includes("react")) {
      setQuestion("How does React handle state internally?");
    } else if (lower.includes("node")) {
      setQuestion("How do you optimize Node.js APIs?");
    } else {
      loadQuestion();
    }

    setAnswer("");
    setScore(null);
    setFeedback("");
    setReport(null);
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>🤖 AI Mock Interview System (Final)</h1>

      <h3>Question:</h3>
      <p style={{ fontWeight: "bold" }}>{question}</p>

      <textarea
        rows={6}
        cols={60}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer..."
      />

      <br /><br />

      <button onClick={submitAnswer}>
        Submit Answer
      </button>

      {report && (
        <div style={{ marginTop: 20 }}>
          <h3>📊 Final Score: {report.total} / 10</h3>

          <p><b>Feedback:</b> {report.feedbackText}</p>

          <p>Communication: {report.communication}</p>
          <p>Technical: {report.technical}</p>
          <p>Confidence: {report.confidence}</p>

          {report.weakness.length > 0 && (
            <div>
              <h4>⚠ Weak Areas:</h4>
              <ul>
                {report.weakness.map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <br />

      <button onClick={nextQuestion}>
        Next Question
      </button>
    </div>
  );
};

export default InterviewSession;