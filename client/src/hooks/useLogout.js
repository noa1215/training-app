import { useNavigate } from "react-router-dom";
import { disconnectSocket } from "../socket";

export default function useLogout() {
  const navigate = useNavigate();

  return function logout() {
    disconnectSocket(); // אחרת החיבור נשאר עם הטוקן של המשתמשת הקודמת
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };
}