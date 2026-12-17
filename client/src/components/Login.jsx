import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [mode, setMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState("");
  const isRegister = mode === "register";
  const navigate = useNavigate();

  function switchAuthMode(nextMode) {
    setMode(nextMode);
    setFeedback("");
  }
  function togglePassword() { setShowPassword(previous => !previous); }
  function handleAuthSubmit(event) {
    event.preventDefault();
    // UI demo only: replace with your actual login/register API.
    const form = new FormData(event.currentTarget);
    navigate(isRegister && form.get("userRole") === "trainer" ? "/trainer-admin" : "/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <aside className="lg:w-5/12 bg-surface-container-low border-b lg:border-b-0 lg:border-l border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl">
        <div>
          <Link className="inline-flex items-center gap-3" dir="ltr" to="/dashboard">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M9 7H6C4.89543 7 4 7.89543 4 9V13.5C4 14.3284 3.32843 15 2.5 15H2V17H2.5C3.32843 17 4 17.6716 4 18.5V23C4 24.1046 4.89543 25 6 25H9" stroke="#D4F828" strokeWidth="2.75" strokeLinecap="round" />
              <path d="M23 7H26C27.1046 7 28 7.89543 28 9V13.5C28 14.3284 28.6716 15 29.5 15H30V17H29.5C28.6716 17 28 17.6716 28 18.5V23C28 24.1046 27.1046 25 26 25H23" stroke="#D4F828" strokeWidth="2.75" strokeLinecap="round" />
              <path d="M10 16H22" stroke="#D4F828" strokeWidth="2.75" strokeLinecap="round" />
              <rect x="10" y="11" width="3" height="10" rx="1" fill="#D4F828" />
              <rect x="19" y="11" width="3" height="10" rx="1" fill="#D4F828" />
            </svg>
            <span className="font-headline text-headline-md text-on-surface tracking-tight">gymfit</span>
          </Link>
        </div>
        <div className="flex flex-col gap-gutter-md max-w-md">
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance" data-design-text-token="display-lg">האימון הבא שלך מתחיל כאן.</h1>
          <p className="text-body-lg text-on-surface-variant text-pretty" data-design-text-token="body-lg">חיבור ישיר בין מתאמנות למאמנת כושר אישית: בניית תוכניות אימון מותאמות, מעקב משקלים וזמנים בלייב, והשוואת ביצועים בזמן אמת.</p>
          <div className="grid grid-cols-2 gap-gutter-md pt-gutter-md">
            <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">8 תרגילים</span>
              <span className="text-body-md text-on-surface-variant" data-design-text-token="body-md">מבנה אימון ממוקד ואפקטיבי</span>
            </div>
            <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-headline-md text-primary tabular-nums" data-design-text-token="headline-md">24/7</span>
              <span className="text-body-md text-on-surface-variant" data-design-text-token="body-md">צ'אט ישיר בלייב עם המאמנת</span>
            </div>
          </div>
        </div>
        <p className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">פרויקט גמר תוכנית הדסים · MERN Stack & Socket.io</p>
      </aside>
      <main className="flex-1 flex items-center justify-center p-gutter-lg lg:p-gutter-xl">
        <div className="w-full max-w-md bg-surface-container border border-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg">
          <div role="tablist" aria-label="בחירת מצב כניסה" className="grid grid-cols-2 gap-1 p-1 bg-surface-container-low border border-outline-variant rounded">
            <button id="tab-login" type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "py-2.5 px-gutter-md rounded-sm font-label text-label-lg bg-primary text-on-primary transition-colors duration-state-change" : "py-2.5 px-gutter-md rounded-sm font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"} onClick={() => switchAuthMode("login")}>
              <span data-design-text-token="label-lg">התחברות</span>
            </button>
            <button id="tab-register" type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "py-2.5 px-gutter-md rounded-sm font-label text-label-lg bg-primary text-on-primary transition-colors duration-state-change" : "py-2.5 px-gutter-md rounded-sm font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"} onClick={() => switchAuthMode("register")}>
              <span data-design-text-token="label-lg">הרשמה חדשה</span>
            </button>
          </div>
          <header className="flex flex-col gap-1">
            <h2 id="auth-heading" className="font-headline text-headline-md text-on-surface" data-design-text-token="headline-md">{isRegister ? "יצירת חשבון חדש" : "כניסה לחשבון"}</h2>
            <p id="auth-subheading" className="text-body-md text-on-surface-variant" data-design-text-token="body-md">{isRegister ? "בחרי את תפקידך והתחילי לעקוב אחר האימונים שלך." : "הזיני את פרטי ההתחברות שלך כדי להמשיך לאימון."}</p>
          </header>
          <form id="auth-form" className="flex flex-col gap-gutter-md" onSubmit={handleAuthSubmit}>
            <div id="register-name-wrap" hidden={!isRegister}>
              <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">שם מלא</span>
                <input id="input-fullname" type="text" placeholder="נועה כהן" className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant px-3.5 py-2.5 text-body-lg focus:border-primary focus:ring-1 focus:ring-primary" required={isRegister} disabled={!isRegister} name="fullName" />
              </label>
            </div>
            <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">דואר אלקטרוני</span>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none" aria-hidden="true">mail</span>
                <input id="input-email" type="email" placeholder="name@gymfit.co.il" inputMode="email" dir="ltr" required={true} className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant pr-10 pl-3.5 py-2.5 text-body-lg text-right focus:border-primary focus:ring-1 focus:ring-primary" name="email" autoComplete="email" />
              </div>
            </label>
            <label data-component-id="input-field-password" data-component-type="input-field" data-component-variant="password" className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">סיסמה</span>
                <a href="#reset" className="text-label-sm text-primary hover:underline" data-design-text-token="label-sm" onClick={(event) => { event.preventDefault(); setFeedback("איפוס סיסמה עדיין לא מחובר לשרת."); }}>שכחת סיסמה?</a>
              </div>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute right-3 text-on-surface-variant pointer-events-none" aria-hidden="true">lock</span>
                <input id="input-password" type={showPassword ? "text" : "password"} placeholder="לפחות 8 תווים" dir="ltr" required={true} className="w-full rounded bg-surface-container-high border border-outline-variant text-on-surface placeholder-on-surface-variant pr-10 pl-10 py-2.5 text-body-lg text-right focus:border-primary focus:ring-1 focus:ring-primary" name="password" autoComplete={isRegister ? "new-password" : "current-password"} minLength={isRegister ? 8 : undefined} />
                <button type="button" aria-label="הצג או הסתר סיסמה" className="absolute left-3 text-on-surface-variant hover:text-on-surface" onClick={togglePassword}>
                  <span id="pw-eye" className="material-symbols-outlined text-title-md" aria-hidden="true">{showPassword ? "visibility_off" : "visibility"}</span>
                </button>
              </div>
            </label>
            <div id="register-role-wrap" className="flex flex-col gap-gutter-xs" hidden={!isRegister}>
              <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">תפקיד במערכת</span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="cursor-pointer">
                  <input type="radio" name="userRole" value="trainee" className="sr-only peer" defaultChecked={true} />
                  <div className="p-3 rounded border border-outline-variant bg-surface-container-low peer-checked:border-primary peer-checked:bg-primary-container flex flex-col gap-1 transition-colors duration-state-change">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">directions_run</span>
                      <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">מתאמנת</span>
                    </div>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">ביצוע ומעקב אימונים</span>
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input type="radio" name="userRole" value="trainer" className="sr-only peer" />
                  <div className="p-3 rounded border border-outline-variant bg-surface-container-low peer-checked:border-primary peer-checked:bg-primary-container flex flex-col gap-1 transition-colors duration-state-change">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-title-md" aria-hidden="true">sports</span>
                      <span className="font-label text-label-lg text-on-surface" data-design-text-token="label-lg">מאמנת</span>
                    </div>
                    <span className="text-label-sm text-on-surface-variant" data-design-text-token="label-sm">ניהול מתאמנות ותוכניות</span>
                  </div>
                </label>
              </div>
            </div>
            <div id="auth-feedback" className="px-3.5 py-2.5 rounded bg-primary-container border border-primary text-on-primary-container text-body-md" hidden={!feedback} role="status">{feedback}</div>
            <button id="auth-submit-btn" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" type="submit" className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-on-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <span id="auth-submit-label" data-design-text-token="label-lg">{isRegister ? "צרי חשבון והתחילי" : "התחברי למערכת"}</span>
            </button>
          </form>
          <div className="flex items-center justify-center gap-2 pt-gutter-sm border-t border-outline-variant text-label-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-success text-title-md" aria-hidden="true">verified_user</span>
            <span data-design-text-token="label-sm">מצב הדגמה — חיבור JWT טרם הוגדר</span>
          </div>
        </div>
      </main>
    </div>
  );
}
