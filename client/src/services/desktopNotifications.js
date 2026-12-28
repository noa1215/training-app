export const isSupported = () => "Notification" in window;

export const getPermission = () =>
  isSupported() ? Notification.permission : "unsupported";

// חייב להיקרא מתוך לחיצה של המשתמשת (דרישת הדפדפנים)
export const requestPermission = async () => {
  if (!isSupported()) return "unsupported";
  return Notification.requestPermission();
};

export const showDesktopNotification = ({ title, body, tag, onClick }) => {
  if (!isSupported() || Notification.permission !== "granted") return;

  const n = new Notification(title, {
  body,
  tag,
  renotify: true,
  dir: "rtl",
  lang: "he",
});

  n.onclick = () => {
    window.focus();
    n.close();
    onClick?.();
  };
};