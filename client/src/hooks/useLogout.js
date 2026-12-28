import { disconnectSocket } from "../socket";

export default function useLogout() {


  return function logout() {
    disconnectSocket(); // אחרת החיבור נשאר עם הטוקן של המשתמשת הקודמת
    localStorage.removeItem("token");
    localStorage.removeItem("user");
        // טעינה מחדש של הדף: מנקה את כל ה-state והחיבורים, ופותחת את ההתחברות נקייה
    window.location.replace("/login");

  };
}