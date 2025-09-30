import React, { useEffect, useState } from 'react';
import { Paths } from "../route/paths.js";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const navigate = useNavigate();
    const [fadeIn, setFadeIn] = useState(false);

    useEffect(() => {
        setTimeout(() => setFadeIn(true), 100); // sayfa açıldığında fade-in
    }, []);

    const handleRegister = (e) => {
        e.preventDefault();
        alert('Kayıt işlemi başarılı! Hoş geldiniz! 🎊');
        navigate(Paths.HOME_PAGE);
    };

    return (
        <div className={`max-w-md mx-auto min-w-xl transition-all duration-700 ease-out ${fadeIn ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">Kayıt Ol ✨</h1>
                <form onSubmit={handleRegister} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad *</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">E-posta veya Telefon *</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Kullanıcı adı *</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Şifre *</label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Şifre Tekrar *</label>
                        <input
                            type="password"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="cursor-pointer w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300"
                    >
                        Kayıt Ol
                    </button>
                </form>
                <p className="text-center text-sm text-gray-600 mt-4">
                    Zaten hesabınız var mı?
                    <button
                        onClick={() => navigate(Paths.LOGIN_PAGE)}
                        className="cursor-pointer text-purple-600 hover:text-purple-700 font-medium ml-1"
                    >
                        Giriş yapın
                    </button>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
