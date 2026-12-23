import Sidebar from "../components/Sidebar";
import MessageToasts from "../components/chat/MessageToasts";
export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <Sidebar />
      {children}
      <MessageToasts />
    </div>
  );
}
