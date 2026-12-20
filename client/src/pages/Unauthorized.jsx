import { Link } from "react-router-dom";
import { connectSocket, finishWorkout } from "../socket";
import { useEffect } from "react";

export default function Unauthorized() {
  useEffect(() => {
    connectSocket();
  }, []);
  return (
    <div style={{ textAlign: "center", marginTop: 60, direction: "rtl" }}>
      <h1>אין לך הרשאה</h1>
      <p>המסך הזה מיועד למאמנות בלבד.</p>
      <Link to="/login">חזרה להתחברות</Link>
      <div style={{ marginTop: 16 }}></div>
      <button
        onClick={() => finishWorkout("סיימתי אימון רגליים").then(console.log)}
      >
        סיימתי אימון
      </button>
    </div>
  );
}
