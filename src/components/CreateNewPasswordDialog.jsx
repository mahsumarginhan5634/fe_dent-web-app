import React, { useState, useEffect } from 'react';
import {useNavigate} from "react-router-dom";
import {Paths} from "../route/paths.js";

const CreateNewPasswordDialog = ({ isOpen, onClose, onSuccess }) => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Password match validation
    const passwordsMatch = newPassword === confirmPassword && confirmPassword.length > 0;
    const hasPassword = newPassword.length > 0;
    const hasConfirmPassword = confirmPassword.length > 0;
    const isFormValid = hasPassword && hasConfirmPassword && passwordsMatch;
    const navigate = useNavigate();

    // Reset form when dialog opens/closes
    useEffect(() => {
        if (isOpen) {
            setNewPassword('');
            setConfirmPassword('');
            setShowNewPassword(false);
            setShowConfirmPassword(false);
            setError('');
            setSuccess(false);
            setIsLoading(false);
        }
    }, [isOpen]);

    // Handle ESC key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEsc);
        return () => document.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid) {
            setError('Lütfen geçerli bir şifre girin ve şifrelerin eşleştiğinden emin olun.');
            return;
        }

        setIsLoading(true);
        setError('');

        try {
            // Simulated API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            setSuccess(true);

            setTimeout(() => {
                onSuccess?.();
                onClose();
                alert('Şifreniz başarıyla güncellendi! Giriş sayfasına yönlendiriliyorsunuz...');
                navigate(Paths.LOGIN_PAGE);
            }, 2000);


        } catch (err) {
            setError('Şifre güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            onClick={handleOverlayClick}
        >
            <div className={`bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4`}>

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
                        <div className="absolute inset-0 bg-white bg-opacity-20 animate-pulse"></div>
                        <span className="text-2xl text-white relative z-10">🔐</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Yeni Şifre Oluştur</h2>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        Hesabınız için güvenli bir şifre belirleyin
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* New Password Field */}
                    <div className="space-y-2">
                        <label htmlFor="newPassword" className="block text-sm font-semibold text-gray-700">
                            Yeni Şifre
                        </label>
                        <div className="relative">
                            <input
                                type={showNewPassword ? 'text' : 'password'}
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-200 pr-12"
                                placeholder="Şifrenizi girin"
                                autoFocus
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                            >
                                <span className="text-xl">{showNewPassword ? '🙈' : '👁️'}</span>
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password Field */}
                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700">
                            Şifre Tekrarı
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                id="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-200 pr-12"
                                placeholder="Şifrenizi tekrar girin"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                            >
                                <span className="text-xl">{showConfirmPassword ? '🙈' : '👁️'}</span>
                            </button>

                            {/* Match Indicator */}
                            {confirmPassword.length > 0 && (
                                <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
                  <span className={`text-xl ${passwordsMatch ? 'text-green-500' : 'text-red-500'}`}>
                    {passwordsMatch ? '✅' : '❌'}
                  </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">⚠️</span>
                                <span>{error}</span>
                            </div>
                        </div>
                    )}

                    {/* Success Message */}
                    {success && (
                        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm">
                            <div className="flex items-center gap-2">
                                <span className="text-lg">✅</span>
                                <span>Şifreniz başarıyla güncellendi!</span>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer flex-1 py-3 px-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gray-200"
                            disabled={isLoading}
                        >
                            İptal
                        </button>
                        <button
                            type="submit"
                            disabled={!isFormValid || isLoading}
                            className="cursor-pointer flex-1 py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-200 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-green-300"
                        >
                            {isLoading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
                            ) : (
                                'Şifreyi Güncelle'
                            )}
                        </button>
                    </div>
                </form>

                {/* Security Tips */}
                <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">💡</span>
                        <div>
                            <h4 className="text-sm font-semibold text-amber-800 mb-2">Güvenlik İpuçları</h4>
                            <ul className="text-xs text-amber-700 space-y-1">
                                <li>• Şifrenizi kimseyle paylaşmayın</li>
                                <li>• Farklı hesaplar için farklı şifreler kullanın</li>
                                <li>• Şifrenizi düzenli olarak güncelleyin</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateNewPasswordDialog;