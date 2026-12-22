import Logo from "./Logo";
export default function AuthBrandPanel() {
  return (
      <aside className="gymfit-brand-panel">
        <Logo />

        <div className="gymfit-brand-content">
          <h1>האימון הבא שלך מתחיל כאן.</h1>
          <p>
            חיבור ישיר בין מתאמנות למאמנת כושר אישית: בניית תוכניות אימון
            מותאמות, מעקב משקלים וזמנים בלייב, והשוואת ביצועים בזמן אמת.
          </p>

          <div className="gymfit-stats">
            <div className="gymfit-stat">
              <strong>8 תרגילים</strong>
              <span>מבנה אימון ממוקד ואפקטיבי</span>
            </div>
            <div className="gymfit-stat">
              <strong dir="ltr">24/7</strong>
              <span>צ׳אט ישיר בלייב עם המאמנת</span>
            </div>
          </div>
        </div>

        <p className="gymfit-brand-footer">פרויקט גמר תוכנית הדסים · MERN Stack &amp; Socket.io</p>
      </aside>
  );
}
