
export default function AuthTabs({ isRegister, isLoading, switchAuthMode }) {
  return (
          <div className="gymfit-auth-tabs" role="group" aria-label="בחירת מצב כניסה">
            <button type="button" aria-pressed={!isRegister} disabled={isLoading}
              className={`gymfit-tab ${!isRegister ? 'is-active' : ''}`}
              onClick={() => switchAuthMode('login')}>
              התחברות
            </button>
            <button type="button" aria-pressed={isRegister} disabled={isLoading}
              className={`gymfit-tab ${isRegister ? 'is-active' : ''}`}
              onClick={() => switchAuthMode('register')}>
              הרשמה חדשה
            </button>
          </div>
  );
}
