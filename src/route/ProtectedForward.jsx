import { Navigate } from "react-router-dom";
import { Paths } from "./paths.js";

export default function ProtectedForward({ children }) {
    const isAuthenticated = !!localStorage.getItem("token");

    if (isAuthenticated) {
        return <Navigate to={Paths.APPOINTMENTS_PANEL_PAGE} replace />;
    }

    return children;
}
