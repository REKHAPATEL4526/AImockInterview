import { BrowserRouter, Routes, Route } from "react-router-dom";
import ResumeUpload from "./pages/ResumeUpload";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import InterviewSession from "./pages/InterviewSession";
import History from "./pages/History";

import ProtectedRoute from "./Components/ProtectedRoute"; // Components ka C capital hai

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Resume Upload */}
        <Route
          path="/upload-resume"
          element={
            <ProtectedRoute>
              <ResumeUpload />
            </ProtectedRoute>
          }
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Interview */}
        <Route
          path="/interview"
          element={
            <ProtectedRoute>
              <InterviewSession />
            </ProtectedRoute>
          }
        />

        {/* History */}
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <History />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;