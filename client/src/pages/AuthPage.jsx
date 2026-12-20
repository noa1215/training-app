import { useNavigate } from 'react-router-dom';
import Login from '../pages/Login.jsx';
import { loginUser, registerUser } from '../api/auth';
import { connectSocket } from '../socket';
export default function AuthPage() {
  const navigate = useNavigate();

  // Login קורא לפונקציה הזו עם (mode, payload) ומציג את השגיאה אם היא זורקת
  const handleAuthSubmit = async (mode, payload) => {
    const data =
      mode === 'register' ? await registerUser(payload) : await loginUser(payload);

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.data.user));

    navigate(data.data.user.role === 'trainer' ? '/' : '/unauthorized', {
      replace: true,
    });
  };

  return <Login onAuthSubmit={handleAuthSubmit} />;
}