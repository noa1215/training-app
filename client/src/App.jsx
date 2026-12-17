
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Workouts from "./pages/Workouts";
import ActiveWorkout from "./pages/ActiveWorkout";
import Chat from "./pages/Chat";
import TrainerAdmin from "./pages/TrainerAdmin";

import "./components/gymfit.css";

export default function App() {
  return (
    <BrowserRouter>
      <div
        className="gymfit-app bg-surface text-on-surface font-body antialiased"
        dir="rtl"
        lang="he"
      >
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workouts" element={<Workouts />} />
          <Route path="/active-workout" element={<ActiveWorkout />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/trainer-admin" element={<TrainerAdmin />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
