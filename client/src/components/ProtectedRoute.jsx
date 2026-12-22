import { Navigate, Outlet, useLocation } from "react-router-dom";

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

export default function ProtectedRoute({ allowedRoles }) {
  const location = useLocation();
  const token = localStorage.getItem("token");
  const user = getStoredUser();

  // לא מחוברת: הפניה להתחברות
  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // מחוברת אבל בלי הרשאה
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

