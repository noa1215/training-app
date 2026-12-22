import Sidebar from "../components/Sidebar";
export default function AppLayout({ children }) {
 return <div className="min-h-screen flex flex-col lg:flex-row"><Sidebar />{children}</div>;
}
