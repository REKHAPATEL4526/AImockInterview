import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const InterviewSetup = () => {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");

  const navigate = useNavigate();

  const handleStart = async () => {
    if (!role || !experience) {
      alert("Please fill all fields");
      return;
    }

    const resumeText = localStorage.getItem("resumeText");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/ai/generate-questions",
        {
          resumeText,
          role,
          experience,
        }
      );

      localStorage.setItem(
        "aiQuestions",
        JSON.stringify(res.data.questions)
      );

      localStorage.setItem(
        "interviewData",
        JSON.stringify({ role, experience })
      );

      navigate("/interview-session");
    } catch (error) {
      console.log(error);
      alert("Error generating questions");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>AI Interview Setup</h1>

      <input
        placeholder="Enter Role (Full Stack, Frontend, Backend)"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Experience (Fresher / 1-2 years)"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
      />

      <br /><br />

      <button onClick={handleStart}>
        Start Interview
      </button>
    </div>
  );
};

export default InterviewSetup;