import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import RegisterGroup from "./pages/RegisterGroup";
import EnterMarks from "./pages/EnterMarks";
import LeaderboardPage from "./pages/LeaderboardPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />
      <Route path="/home" element={<Home />} />
      <Route path="/register-group" element={<RegisterGroup />} />
      <Route path="/enter-marks" element={<EnterMarks />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
    </Routes>
  );
}

export default AppRoutes;
