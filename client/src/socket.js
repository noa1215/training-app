import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';

let socket = null;

// ===== חיבור =====
// חיבור יחיד לכל האפליקציה (singleton): קריאה חוזרת מחזירה את אותו socket
export const connectSocket = () => {
  if (socket) return socket;

  socket = io(SOCKET_URL, {
    auth: { token: localStorage.getItem('token') },
  });

  socket.on('connect', () => console.log('socket connected:', socket.id));
  socket.on('connect_error', (err) => console.log('socket נדחה:', err.message));

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = () => socket;

// שליחת אירוע וקבלת אישור מהשרת (עם timeout)
const emitWithAck = async (event, payload) => {
  if (!socket) throw new Error('אין חיבור לשרת');
  const res = await socket.timeout(5000).emitWithAck(event, payload);
  if (!res?.ok) throw new Error(res?.message || 'הפעולה נכשלה');
  return res;
};

// ===== צ'אט =====
export const joinChat = (otherUserId) => emitWithAck('chat:join', { otherUserId });

export const leaveChat = (otherUserId) => socket?.emit('chat:leave', { otherUserId });

export const sendMessage = (otherUserId, text) =>
  emitWithAck('send_message', { otherUserId, text });

export const markChatRead = (otherUserId) =>
  socket?.emit('chat:read', { otherUserId });

// מחזירה פונקציית ניקוי, לשימוש ב-useEffect
export const onReceiveMessage = (callback) => {
  if (!socket) return () => {};
  socket.on('receive_message', callback);
  return () => socket.off('receive_message', callback);
};

// התראה על הודעה חדשה, מכל שיחה
export const onMessageNotification = (callback) => {
  if (!socket) return () => {};
  socket.on('message_notification', callback);
  return () => socket.off('message_notification', callback);
};

// ===== התראות סיום אימון =====
// מתאמנת מדווחת על סיום אימון
export const finishWorkout = (note = '') => emitWithAck('workout_finished', { note });

// מאמנת מקבלת התראה
export const onWorkoutFinished = (callback) => {
  if (!socket) return () => {};
  socket.on('workout_finished_notification', callback);
  return () => socket.off('workout_finished_notification', callback);
};