import { Navigate } from "react-router-dom";
import { Paths } from "./paths.js";

export default function ProtectedBackward({ children }) {
    const isAuthenticated = !!localStorage.getItem("token");

    if (!isAuthenticated) {
        return <Navigate to={Paths.LOGIN_PAGE} replace />;
    }

    return children;
}
