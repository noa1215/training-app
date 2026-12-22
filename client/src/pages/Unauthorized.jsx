import { Link } from "react-router-dom";

export default function Unauthorized() {
  return (
    <div style={{ textAlign: "center", marginTop: 60, direction: "rtl" }}>
      <h1>אין לך הרשאה</h1>
      <p>המסך הזה מיועד למאמנות בלבד.</p>
      <Link to="/login">חזרה להתחברות</Link>
    </div>
  );
}
