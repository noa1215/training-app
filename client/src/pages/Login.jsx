import { useState } from 'react';
import './Login.css';

function Icon({ children, className = '' }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

 function Logo() {
  return (
    <div className="gymfit-logo" dir="ltr">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M9 7H6C4.89543 7 4 7.89543 4 9V13.5C4 14.3284 3.32843 15 2.5 15H2V17H2.5C3.32843 17 4 17.6716 4 18.5V23C4 24.1046 4.89543 25 6 25H9" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" />
        <path d="M23 7H26C27.1046 7 28 7.89543 28 9V13.5C28 14.3284 28.6716 15 29.5 15H30V17H29.5C28.6716 17 28 17.6716 28 18.5V23C28 24.1046 27.1046 25 26 25H23" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" />
        <path d="M10 16H22" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" />
        <rect x="10" y="11" width="3" height="10" rx="1" fill="currentColor" />
        <rect x="19" y="11" width="3" height="10" rx="1" fill="currentColor" />
      </svg>
      <span>gymfit</span>
    </div>
  );
}

const roles = [
  { value: 'trainee', icon: 'directions_run', title: 'מתאמנת', description: 'ביצוע ומעקב אימונים' },
  { value: 'trainer', icon: 'sports', title: 'מאמנת', description: 'ניהול מתאמנות ותוכניות' },
];

// Pass an async onAuthSubmit(mode, payload) function to connect your API.
// It should reject on failure and may navigate after a successful response.
export default function Login({ onAuthSubmit, onForgotPassword, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode === 'register' ? 'register' : 'login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('trainee');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const isRegister = mode === 'register';

  function switchAuthMode(nextMode) {
    if (nextMode === mode) return;
    setMode(nextMode);
    setPassword('');
    setShowPassword(false);
    setFeedback(null);
  }

  async function handleAuthSubmit(event) {
    event.preventDefault();
    if (isLoading) return;
    setFeedback(null);

    if (isRegister && !fullName.trim()) {
      setFeedback({ type: 'error', message: 'יש להזין שם מלא.' });
      return;
    }

    const payload = isRegister
      ? { fullName: fullName.trim(), email: email.trim(), password, role }
      : { email: email.trim(), password };

    if (!onAuthSubmit) {
      setFeedback({ type: 'info', message: 'הטופס תקין. טרם בוצע חיבור לשרת.' });
      return;
    }

    setIsLoading(true);
    try {
      await onAuthSubmit(mode, payload);
      setFeedback({ type: 'success', message: isRegister ? 'ההרשמה הושלמה בהצלחה!' : 'ההתחברות הושלמה בהצלחה!' });
    } catch (error) {
      setFeedback({ type: 'error', message: error?.message || 'אירעה שגיאה. נסי שוב.' });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="gymfit-auth" dir="rtl" lang="he">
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

      <main className="gymfit-auth-main">
        <section className="gymfit-auth-card" aria-labelledby="gymfit-auth-heading">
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

          <header className="gymfit-auth-header">
            <h2 id="gymfit-auth-heading">{isRegister ? 'יצירת חשבון חדש' : 'כניסה לחשבון'}</h2>
            <p>{isRegister
              ? 'בחרי את תפקידך והתחילי לעקוב אחר האימונים שלך.'
              : 'הזיני את פרטי ההתחברות שלך כדי להמשיך לאימון.'}</p>
          </header>

          <form className="gymfit-auth-form" onSubmit={handleAuthSubmit}>
            {isRegister && (
              <label className="gymfit-field">
                <span>שם מלא</span>
                <input type="text" name="fullName" placeholder="נועה כהן" autoComplete="name"
                  value={fullName} onChange={(event) => setFullName(event.target.value)} required />
              </label>
            )}

            <label className="gymfit-field">
              <span>דואר אלקטרוני</span>
              <div className="gymfit-input-wrap">
                <Icon className="gymfit-input-icon">mail</Icon>
                <input className="gymfit-input-with-icon" type="email" name="email"
                  placeholder="name@gymfit.co.il" inputMode="email" dir="ltr" autoComplete="email"
                  value={email} onChange={(event) => setEmail(event.target.value)} required />
              </div>
            </label>

            <div className="gymfit-field">
              <div className="gymfit-field-heading">
                <label htmlFor="gymfit-password">סיסמה</label>
                {!isRegister && (
                  <button type="button" className="gymfit-forgot-password"
                    onClick={() => onForgotPassword
                      ? onForgotPassword(email)
                      : setFeedback({ type: 'info', message: 'איפוס סיסמה טרם חובר לשרת.' })}>
                    שכחת סיסמה?
                  </button>
                )}
              </div>
              <div className="gymfit-input-wrap">
                <Icon className="gymfit-input-icon">lock</Icon>
                <input id="gymfit-password" className="gymfit-password-input" name="password"
                  type={showPassword ? 'text' : 'password'} dir="ltr"
                  placeholder={isRegister ? 'לפחות 8 תווים' : 'הזיני סיסמה'}
                  autoComplete={isRegister ? 'new-password' : 'current-password'}
                  minLength={isRegister ? 8 : undefined}
                  value={password} onChange={(event) => setPassword(event.target.value)} required />
                <button type="button" className="gymfit-password-toggle"
                  aria-label={showPassword ? 'הסתרת סיסמה' : 'הצגת סיסמה'}
                  onClick={() => setShowPassword((previous) => !previous)}>
                  <Icon>{showPassword ? 'visibility_off' : 'visibility'}</Icon>
                </button>
              </div>
            </div>

            {isRegister && (
              <fieldset className="gymfit-role-field">
                <legend>תפקיד במערכת</legend>
                <div className="gymfit-role-options">
                  {roles.map((item) => (
                    <label className="gymfit-role-option" key={item.value}>
                      <input type="radio" name="userRole" value={item.value}
                        checked={role === item.value} onChange={(event) => setRole(event.target.value)} />
                      <div className="gymfit-role-card">
                        <div className="gymfit-role-title">
                          <Icon>{item.icon}</Icon>
                          <span>{item.title}</span>
                        </div>
                        <span className="gymfit-role-description">{item.description}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {feedback && (
              <div className={`gymfit-feedback gymfit-feedback--${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}>{feedback.message}</div>
            )}

            <button type="submit" className="gymfit-submit" disabled={isLoading}>
              {isLoading ? 'מעבדת נתונים...' : isRegister ? 'צרי חשבון והתחילי' : 'התחברי למערכת'}
            </button>
          </form>

          <div className="gymfit-security-note">
            <Icon>verified_user</Icon>
            <span>התחברות לחשבון · JWT Session Token</span>
          </div>
        </section>
      </main>
    </div>
  );
}
