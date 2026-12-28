import { useNavigate, useLocation } from "react-router-dom";
import LoginScreen from "../components/auth/LoginScreen.jsx";
import { loginUser, registerUser } from "../api/auth";
import { disconnectSocket } from "../socket";

export default function AuthPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // הדף שהמשתמשת ניסתה להגיע אליו לפני שהופנתה להתחברות (כולל ?with=... בצ'אט)
  const fromPath = location.state?.from?.pathname;
  const fromSearch = location.state?.from?.search || "";
  const target =
    fromPath && fromPath !== "/login" ? `${fromPath}${fromSearch}` : "/dashboard";

  // LoginScreen קורא לפונקציה הזו עם (mode, payload) ומציג את השגיאה אם היא זורקת
  const handleAuthSubmit = async (mode, payload) => {
    const data =
      mode === "register" ? await registerUser(payload) : await loginUser(payload);

    // סוגרים חיבור Socket ישן, כדי שהחיבור הבא ייווצר עם הטוקן החדש
    disconnectSocket();

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.data.user));

    navigate(target, { replace: true });
  };

  return <LoginScreen onAuthSubmit={handleAuthSubmit} />;
}