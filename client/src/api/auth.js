import { API_URL } from "../config";
const request = async (path, body) => {
  const res = await fetch(`${API_URL}/api/v1${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'משהו השתבש');
  }
  return data;
};

export const registerUser = (payload) => request('/auth/register', payload);
export const loginUser = (payload) => request('/auth/login', payload);