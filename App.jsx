import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import StudentDashboard from "./StudentDashboard";
import Profile from "./pages/Profile";
import Attendance from "./pages/Attendance";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/attendance"
          element={<Attendance />}
        />

        <Route
          path="/courses"
          element={<Courses />}
        />

        <Route
          path="/assignments"
          element={<Assignments />}
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;