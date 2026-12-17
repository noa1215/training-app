
import { Routes, Route } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ActiveWorkoutPage from "./pages/ActiveWorkoutPage";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage />} />

      <Route path="/" element={<h1>דף הבית (בקרוב)</h1>} />

      <Route
        element={<ProtectedRoute allowedRoles={["trainer"]} />}
      >
        <Route
          path="/dashboard"
          element={<h1>דשבורד מאמנת (בקרוב)</h1>}
        />
      </Route>

      <Route
        path="/active-workout/:workoutId"
        element={<ActiveWorkoutPage />}
      />
    </Routes>
  );
}

export default App;
