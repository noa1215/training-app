
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "./pages/AuthPage";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import ActiveWorkout from "./pages/ActiveWorkout";
import ActiveWorkoutPage from "./pages/ActiveWorkoutPage";
import Chat from "./pages/Chat";
import TrainerAdmin from "./pages/TrainerAdmin";

import "./components/gymfit.css";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div
        className="gymfit-app bg-surface text-on-surface font-body antialiased"
        dir="rtl"
        lang="he"
      >
        <Routes>
          {/* התחברות */}
          <Route path="/login" element={<AuthPage />} />

          {/* חוסר הרשאה */}
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* מסכים שמחייבים התחברות */}
          <Route element={<ProtectedRoute />}>
            <Route
              path="/"
              element={<Navigate to="/dashboard" replace />}
            />

            {/* דשבורד למאמנת */}
            <Route element={<ProtectedRoute allowedRoles={["trainer"]} />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/trainer-admin" element={<TrainerAdmin />} />
            </Route>

            <Route path="/workouts" element={<Workouts />} />
            <Route path="/active-workout" element={<ActiveWorkout />} />
            <Route
              path="/active-workout/:workoutId"
              element={<ActiveWorkoutPage />}
            />
            <Route path="/chat" element={<Chat />} />
          </Route>

          {/* נתיב לא קיים */}
          <Route
            path="*"
            element={<Navigate to="/login" replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
