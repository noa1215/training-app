import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import ActiveWorkout from "./pages/ActiveWorkout";
import Chat from "./pages/Chat";
import TrainerAdmin from "./pages/TrainerAdmin";

import "./components/gymfit.css";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <div
        className="gymfit-app bg-surface text-on-surface font-body antialiased"
        dir="rtl"
        lang="he"
      >
        <Routes>
          {/* התחברות והרשמה */}
          <Route path="/login" element={<AuthPage />} />

          {/* חוסר הרשאה */}
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* כל המסכים שמחייבים התחברות */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route
              path="/dashboard"
              element={<ProtectedRoute allowedRoles={["trainer"]} />}
            />

            <Route path="/workouts" element={<Workouts />} />
            <Route path="/active-workout" element={<ActiveWorkout />} />
            <Route path="/chat" element={<Chat />} />

            <Route
              path="/trainer-admin"
              element={<ProtectedRoute allowedRoles={["trainer"]} />}
            />
          </Route>

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trainer-admin" element={<TrainerAdmin />} />
          {/* נתיב לא קיים */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
