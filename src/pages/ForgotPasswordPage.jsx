import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Paths } from "../route/paths.js";
import OTPCodeDialog from "../components/OTPCodeDialog.jsx";

const ForgotPasswordPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        contact: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const [otpDialogIsOpen , setOtpDialogIsOpen] = useState(false);
    const [contactData , setContactData] = useState({type:"",data:""});
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 50);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        setSuccessMessage(null)
    },[otpDialogIsOpen])

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (!formData.username.trim() || !formData.contact.trim()) {
            return 'Lütfen tüm alanları doldurun.';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;

        if (emailRegex.test(formData.contact)) {
            setContactData({type:"email" , data:formData.contact})
            return ;
        }

        else if(phoneRegex.test(formData.contact)){
            setContactData({type:"phone" , data:formData.contact})
            return ;
        }
        return 'Lütfen geçerli bir e-posta adresi veya telefon numarası girin.';
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');

        const validationError = validateForm();
        if (validationError) {
            setErrorMessage(validationError);
            return;
        }

        setIsLoading(true);

        setTimeout(() => {
            if (Math.random() > 0.2) {
                setSuccessMessage('Şifre sıfırlama için kod gönderildi. Lütfen e-posta kutunuzu veya SMS\'lerinizi kontrol edin.');
                setFormData({ username: '', contact: '' });
                setTimeout(() => {
                    setOtpDialogIsOpen(true);
                },3000);
            } else {
                setErrorMessage('Girilen bilgiler sistemde bulunamadı. Lütfen bilgilerinizi kontrol edip tekrar deneyin.');
            }
            setIsLoading(false);
        }, 2000);
    };

    const getContactIcon = () => {
        if (formData.contact.includes('@')) {
            return '📧';
        } else if (/^\d/.test(formData.contact)) {
            return '📱';
        }
        return '📧';
    };

    return (
        <div className="min-h-screen min-w-full flex items-center justify-center">
            <OTPCodeDialog isOpen={otpDialogIsOpen} onClose={() => setOtpDialogIsOpen(false)} contact={contactData}/>
            <div
                className={`bg-white rounded-3xl shadow-2xl p-10 w-full max-w-2xl relative overflow-hidden border-indigo-500 transform transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
                }`}
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-5 text-3xl text-white shadow-lg animate-pulse">
                        🔒
                    </div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-3">Şifremi Unuttum</h1>
                    <p className="text-gray-600 text-base leading-relaxed">
                        Endişelenmeyin! Kullanıcı adınızı ve e-posta adresinizi veya telefon numaranızı girin,
                        şifre sıfırlama için gerekli olan kodu size gönderelim.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
                            Kullanıcı Adı
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                id="username"
                                name="username"
                                className="w-full px-5 py-4 pr-12 border-2 border-gray-200 rounded-xl text-base bg-gray-50 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all duration-300 transform focus:-translate-y-1"
                                placeholder="Kullanıcı adınızı girin"
                                value={formData.username}
                                onChange={handleInputChange}
                                required
                            />
                            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg pointer-events-none">
                                👤
                            </span>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="contact" className="block text-sm font-semibold text-gray-700 mb-2">
                            E-posta veya Telefon Numarası
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                className="w-full px-5 py-4 pr-12 border-2 border-gray-200 rounded-xl text-base bg-gray-50 focus:bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200 transition-all duration-300 transform focus:-translate-y-1"
                                placeholder="ornek@email.com veya 0555 123 45 67"
                                value={formData.contact}
                                onChange={handleInputChange}
                                required
                            />
                            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg pointer-events-none">
                                {getContactIcon()}
                            </span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={`cursor-pointer w-full py-4 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 relative overflow-hidden ${
                            isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:from-indigo-600 hover:to-purple-700'
                        }`}
                        disabled={isLoading}
                    >
                        <div className="flex items-center justify-center gap-3">
                            {isLoading && (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            )}
                            <span>{isLoading ? 'Gönderiliyor...' : 'Kod Gönder'}</span>
                        </div>
                    </button>
                </form>

                {
                    successMessage && (
                    <div className="mt-5 p-5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl text-center animate-pulse">
                        <h4 className="font-semibold mb-2">✅ Başarılı!</h4>
                        <p className="text-sm">{successMessage}</p>
                    </div>
                )}

                {errorMessage && (
                    <div className="mt-4 p-4 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl text-center animate-bounce">
                        <h4 className="font-semibold mb-2">❌ Hata!</h4>
                        <p className="text-sm">{errorMessage}</p>
                    </div>
                )}

                <div className="mt-6 bg-gray-50 rounded-xl p-5 border-indigo-500">
                    <h4 className="text-gray-800 font-semibold mb-2 flex items-center gap-2">
                        🛡️ Güvenlik Bilgisi
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Şifre sıfırlama için gönderilen 6 haneli kod sadece 15 dakika geçerlidir.
                        Kodu aldıktan sonra hemen kullanmanızı öneririz.
                        Eğer e-posta gelmezse spam klasörünüzü kontrol edin.
                    </p>
                </div>

                <div className="my-8 text-center relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative bg-white px-4">
                        <span className="text-gray-400 text-sm">veya</span>
                    </div>
                </div>

                <div className="text-center">
                    <button
                        onClick={() => navigate(Paths.LOGIN_PAGE)}
                        className="cursor-pointer text-indigo-600 hover:text-purple-600 font-medium inline-flex items-center gap-2 transition-all duration-300 transform hover:-translate-x-1"
                    >
                        ← Giriş sayfasına dön
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
