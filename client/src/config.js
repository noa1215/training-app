const API = (import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1").replace(/\/+$/, "");

export const API_URL = API;
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || new URL(API).origin;