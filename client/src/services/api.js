
import axios from "axios";

// יצירת מופע Axios מרכזי
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor לבקשות – צירוף JWT אוטומטי
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor לתגובות – טיפול בשגיאות
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;

        if (status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.location.href = "/login";
        }

        if (status === 403) {
            console.error("אין הרשאה לבצע פעולה זו");
        }

        return Promise.reject(error);
    }
);

export default api;
