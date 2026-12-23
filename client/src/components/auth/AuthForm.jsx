import { useState } from "react";
import Icon from "./Icon";
import AuthTabs from "./AuthTabs";
import RoleSelector from "./RoleSelector";
export default function AuthForm({ onAuthSubmit, onForgotPassword, initialMode = 'login' }) {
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
        <section className="gymfit-auth-card" aria-labelledby="gymfit-auth-heading">
          <AuthTabs {...{isRegister, isLoading, switchAuthMode}} />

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
              <RoleSelector role={role} setRole={setRole} />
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
  );
}
