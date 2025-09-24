import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import {Paths} from "./paths.js";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import AboutUsPage from "../pages/AboutUsPage.jsx";
import TreatmentsPage from "../pages/TreatmentsPage.jsx";
import AppointmentsPage from "../pages/AppointmentsPage.jsx";
import ContactPage from "../pages/ContactPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";

export default function PageRoutes() {
    return (
        <Routes>
            <Route path={Paths.HOME_PAGE} element={<HomePage />} />
            <Route path={Paths.ABOUT_US_PAGE} element={<AboutUsPage />} />
            <Route path={Paths.TREATMENTS_PAGE} element={<TreatmentsPage />} />
            <Route path={Paths.APPOINTMENTS_PAGE} element={<AppointmentsPage />} />
            <Route path={Paths.CONTACT_PAGE} element={<ContactPage />} />
            <Route path={Paths.LOGIN_PAGE} element={<LoginPage />} />
            <Route path={Paths.REGISTER_PAGE} element={<RegisterPage />} />
            <Route path={Paths.NOT_FOUND} element={<NotFoundPage />} />
        </Routes>
    );
}
