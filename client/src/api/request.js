import { API_URL } from "../config";

export const request = async (path, { method = 'GET', body } = {}) => {
  const token = localStorage.getItem('token');

  const res = await fetch(`${API_URL}/api/v1${path}`, {
    method,
    headers: {
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));

  // טוקן פג או לא תקין: חזרה למסך ההתחברות
  if (res.status === 401) {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  if (!res.ok) throw new Error(data.message || 'משהו השתבש');
  return data;
};