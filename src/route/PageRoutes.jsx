import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import { Paths } from "./paths.js";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import AboutUsPage from "../pages/AboutUsPage.jsx";
import TreatmentsPage from "../pages/TreatmentsPage.jsx";
import CreateAppointmentPage from "../pages/CreateAppointmentPage.jsx";
import ContactPage from "../pages/ContactPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
import ForgotPasswordPage from "../pages/ForgotPasswordPage.jsx";
import AppointmentPanelPage from "../pages/AppointmentPanelPage.jsx";

import ProtectedBackward from "./ProtectedBackward.jsx";
import ProtectedForward from "./ProtectedForward.jsx";

export default function PageRoutes() {
    return (
        <Routes>
            <Route path={Paths.HOME_PAGE} element={<HomePage />} />
            <Route path={Paths.ABOUT_US_PAGE} element={<AboutUsPage />} />
            <Route path={Paths.TREATMENTS_PAGE} element={<TreatmentsPage />} />
            <Route
                    path={Paths.TAKE_APPOINTMENTS_PAGE}
                   element={
                       <ProtectedBackward>
                           <CreateAppointmentPage />
                       </ProtectedBackward>
                   }

            />

            <Route
                path={Paths.APPOINTMENTS_PANEL_PAGE}
                element={
                    <ProtectedBackward>
                        <AppointmentPanelPage />
                    </ProtectedBackward>
                }
            />

            <Route path={Paths.CONTACT_PAGE} element={<ContactPage />} />

            <Route
                path={Paths.LOGIN_PAGE}
                element={
                    <ProtectedForward>
                        <LoginPage />
                    </ProtectedForward>
                }
            />
            <Route
                path={Paths.REGISTER_PAGE}
                element={
                    <ProtectedForward>
                        <RegisterPage />
                    </ProtectedForward>
                }
            />

            <Route path={Paths.FORGOT_PASSWORD_PAGE} element={<ForgotPasswordPage />} />
            <Route path={Paths.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
    );
}
