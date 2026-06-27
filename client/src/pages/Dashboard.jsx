// import { useNavigate } from "react-router-dom";

// const Dashboard = () => {
//   const navigate = useNavigate();

//   const user = JSON.parse(localStorage.getItem("user"));

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     localStorage.removeItem("resumeText");
//     localStorage.removeItem("aiQuestions");
//     localStorage.removeItem("interviewData");

//     navigate("/login");
//   };

//   return (
//     <div style={{ padding: 30 }}>
//       <h1>AI Mock Interview Platform</h1>

//       <h2>Welcome {user?.name || "User"}</h2>

//       <hr />

//       {/* 🔥 BUTTON 1 */}
//       <button onClick={() => navigate("/upload-resume")}>
//         📄 Upload Resume
//       </button>

//       <br /><br />

//       {/* 🔥 BUTTON 2 */}
//       <button onClick={() => navigate("/interview")}>
//         🎯 Start Interview
//       </button>

//       <br /><br />

//       {/* 🔥 BUTTON 3 */}
//       <button onClick={logout}>
//         🚪 Logout
//       </button>
//     </div>
//   );
// };

// export default Dashboard;

import { useNavigate } from "react-router-dom";

const Dashboard = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("resumeText");
    localStorage.removeItem("aiQuestions");
    localStorage.removeItem("interviewData");

    navigate("/login");
  };

  return (

    <div className="dashboard">

      <h1>🤖 AI Mock Interview</h1>

      <h2>Welcome, {user?.name}</h2>

      <div className="dashboard-grid">

        <div
          className="card"
          onClick={() => navigate("/upload-resume")}
        >
          <h2>📄</h2>

          <h3>Upload Resume</h3>

          <p>
            Upload your resume and let AI analyze your profile.
          </p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/interview")}
        >
          <h2>🎯</h2>

          <h3>Start Interview</h3>

          <p>
            Practice AI generated interview questions.
          </p>
        </div>

        <div
          className="card"
          onClick={logout}
        >
          <h2>🚪</h2>

          <h3>Logout</h3>

          <p>
            Securely logout from your account.
          </p>
        </div>

      </div>

    </div>

  );
};

export default Dashboard;