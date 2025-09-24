import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {Paths} from "../route/paths.js";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const navItems = [
        { id: Paths.HOME_PAGE, label: '🏠 Ana Sayfa' },
        { id: Paths.ABOUT_US_PAGE, label: '👨‍⚕️ Hakkımızda' },
        { id: Paths.TREATMENTS_PAGE, label: '🦷 Tedaviler' },
        { id: Paths.APPOINTMENTS_PAGE, label: '📅 Randevu Al' },
        { id: Paths.CONTACT_PAGE, label: '📞 İletişim' },
        { id: Paths.LOGIN_PAGE , label: 'Giriş Yap'},
        { id: Paths.REGISTER_PAGE , label: 'Kayıt Ol'},

    ];

    return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Navbar */}
            <nav className="bg-white shadow-lg sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <Link to={Paths.HOME_PAGE} className="flex items-center cursor-pointer">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                                🦷 DentCare Diş Kliniği
                            </h1>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:block">
                            <div className="ml-10 flex items-baseline space-x-4">
                                {
                                    navItems.map((item) => (
                                        <Link
                                            key={item.id}
                                            to={item.id}
                                            className={`cursor-pointer px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-gray-100 ${
                                                location.pathname === item.id
                                                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                                    : 'text-gray-700'
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    ))
                                }
                            </div>
                        </div>


                        {/* Mobile menu button */}
                        <div className="lg:hidden">
                            <button
                                onClick={toggleMobileMenu}
                                className="cursor-pointer p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-300"
                            >
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className={`lg:hidden bg-white border-t border-gray-200 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {
                            navItems.map((item) => (
                            <Link
                                key={item.id}
                                to={item.id}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-all duration-300 ${
                                    location.pathname === item.id
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>
        </div>
    );
}
