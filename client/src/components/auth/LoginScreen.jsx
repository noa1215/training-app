import AuthBrandPanel from "./AuthBrandPanel";
import AuthForm from "./AuthForm";
import "../../styles/Login.css";
export default function LoginScreen(props) {
 return <div className="gymfit-auth" dir="rtl" lang="he"><AuthBrandPanel /><main className="gymfit-auth-main"><AuthForm {...props} /></main></div>;
}
