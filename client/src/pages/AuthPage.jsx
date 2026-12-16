import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../api/auth.js';

const emailRegex = /^\S+@\S+\.\S+$/;

export default function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const isRegister = mode === 'register';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setServerError('');
  };

  const validate = () => {
    const newErrors = {};
    if (isRegister) {
      const name = form.fullName.trim();
      if (name.length < 2) newErrors.fullName = 'שם מלא חייב להכיל לפחות 2 תווים';
      else if (name.length > 60) newErrors.fullName = 'שם מלא ארוך מדי';
    }
    if (!emailRegex.test(form.email.trim())) newErrors.email = 'כתובת אימייל לא תקינה';
    if (form.password.length < 8) newErrors.password = 'הסיסמה חייבת להכיל לפחות 8 תווים';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError('');
    try {
      const payload = isRegister
        ? { fullName: form.fullName.trim(), email: form.email.trim(), password: form.password }
        : { email: form.email.trim(), password: form.password };

      const data = isRegister ? await registerUser(payload) : await loginUser(payload);

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      navigate('/');
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(isRegister ? 'login' : 'register');
    setErrors({});
    setServerError('');
  };

  return (
    <div style={{ maxWidth: 400, margin: '60px auto', direction: 'rtl' }}>
      <h1>{isRegister ? 'הרשמה' : 'התחברות'}</h1>

      <form onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <div>
            <label>שם מלא</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} />
            {errors.fullName && <p style={{ color: 'red' }}>{errors.fullName}</p>}
          </div>
        )}

        <div>
          <label>אימייל</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
        </div>

        <div>
          <label>סיסמה</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} />
          {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
        </div>

        {serverError && <p style={{ color: 'red' }}>{serverError}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'רגע...' : isRegister ? 'להרשמה' : 'להתחברות'}
        </button>
      </form>

      <p>
        {isRegister ? 'כבר יש לך חשבון?' : 'אין לך חשבון?'}{' '}
        <button type="button" onClick={switchMode}>
          {isRegister ? 'להתחברות' : 'להרשמה'}
        </button>
      </p>
    </div>
  );
}