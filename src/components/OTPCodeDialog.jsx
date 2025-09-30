import React, { useState, useEffect, useRef } from 'react';
import CreateNewPasswordDialog from "./CreateNewPasswordDialog.jsx";

const OTPCodeDialog = ({ isOpen, onClose, contact = {type:"",data:""} }) => {
    const INITIAL_OTP = Array(6).fill('');
    const INITIAL_TIME = 120;

    const [otpValues, setOtpValues] = useState(INITIAL_OTP);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
    const [showResendButton, setShowResendButton] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [animate, setAnimate] = useState(false);
    const [newPasswordDialogIsOpen, setNewPasswordDialogIsOpen] = useState(false);

    const inputRefs = useRef([]);
    const timerRef = useRef(null);
    const correctOTP = '123456';

    const clearMessages = () => {
        setErrorMessage('');
        setSuccessMessage('');
        setIsShaking(false);
    };

    const resetAll = () => {
        setOtpValues(INITIAL_OTP);
        setTimeLeft(INITIAL_TIME);
        setShowResendButton(false);
        setErrorMessage('');
        setSuccessMessage('');
        setIsShaking(false);
        setIsLoading(false);
        setAnimate(false);
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };

    const startTimer = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setShowResendButton(false);
        setTimeLeft(INITIAL_TIME);
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setShowResendButton(true);
                    if (timerRef.current) {
                        clearInterval(timerRef.current);
                        timerRef.current = null;
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    useEffect(() => {
        if (isOpen) {
            setAnimate(true);
            startTimer();
        }
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [isOpen]);

    useEffect(() => {
        if (isOpen && inputRefs.current[0]) {
            setTimeout(() => {
                inputRefs.current[0].focus();
            }, 200);
        }
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const handleInputChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const newValues = [...otpValues];
        newValues[index] = value.slice(-1);
        setOtpValues(newValues);
        if (value && index < 5) inputRefs.current[index + 1]?.focus();
        clearMessages();
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
        if (e.key === 'Enter') handleVerify();
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text');
        const digits = pastedData.replace(/\D/g, '').slice(0, 6);
        const newValues = [...otpValues];
        digits.split('').forEach((digit, idx) => {
            if (idx < 6) newValues[idx] = digit;
        });
        setOtpValues(newValues);
        const lastIndex = Math.min(digits.length - 1, 5);
        inputRefs.current[lastIndex]?.focus();
    };

    const showError = (message) => {
        setErrorMessage(message);
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
    };

    const showSuccess = (message) => {
        setSuccessMessage(message);
    };

    const handleVerify = async () => {
        const otpValue = otpValues.join('');
        if (otpValue.length !== 6) {
            showError('❌ Lütfen 6 haneli kodu eksiksiz girin.');
            return;
        }
        setIsLoading(true);
        clearMessages();
        await new Promise(resolve => setTimeout(resolve, 1500));
        if (otpValue === correctOTP) {
            showSuccess('✅ Kod doğrulandı! Yönlendiriliyorsunuz...');
            setAnimate(false);
            setTimeout(() => {
                resetAll();
                onClose();
                setNewPasswordDialogIsOpen(true);
            }, 500);
        } else {
            showError('❌ Geçersiz kod! Lütfen tekrar deneyin.');
            setOtpValues(INITIAL_OTP);
            inputRefs.current[0]?.focus();
        }
        setIsLoading(false);
    };

    const handleResend = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setOtpValues(INITIAL_OTP);
        clearMessages();
        startTimer();
        inputRefs.current[0]?.focus();
        const tempSuccess = '📱 Yeni kod gönderildi!';
        setSuccessMessage(tempSuccess);
        setTimeout(() => {
            setSuccessMessage(prev => (prev === tempSuccess ? '' : prev));
        }, 3000);
    };

    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    };

    const isVerifyDisabled = otpValues.join('').length !== 6 || isLoading;

    if (!isOpen && !newPasswordDialogIsOpen) return null;

    return (
        <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4">
            <CreateNewPasswordDialog
                isOpen={newPasswordDialogIsOpen}
                onClose={() => setNewPasswordDialogIsOpen(false)}
                onSuccess={() => "Şifreniz başarıyla güncellendi"}
            />
            <div className={`bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md mx-4 transform transition-all duration-500 ${animate ? 'opacity-100 scale-100' : 'opacity-0 scale-95'} ${isShaking ? 'animate-pulse' : ''}`}>
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <span className="text-2xl text-white">📱</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Doğrulama Kodu</h2>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        <span className="font-medium">
                            {contact.type === "phone" ? `${contact.data} telefon numarasına gönderilen 6 haneli kodu giriniz` : `${contact.data} email adresine gönderilen 6 haneli kodu giriniz`}
                        </span>
                    </p>
                </div>
                <div className="mb-6">
                    <div className="flex justify-center gap-3 mb-4">
                        {otpValues.map((value, index) => (
                            <input
                                key={index}
                                ref={el => inputRefs.current[index] = el}
                                type="text"
                                maxLength="1"
                                value={value}
                                onChange={(e) => handleInputChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                onPaste={handlePaste}
                                className={`w-12 h-12 text-center text-xl font-bold border-2 rounded-lg focus:outline-none transition-all duration-200 transform focus:scale-110 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 ${errorMessage ? 'border-red-500 bg-red-50' : successMessage ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'}`}
                            />
                        ))}
                    </div>
                    {errorMessage && <div className="text-red-500 text-sm text-center animate-bounce">{errorMessage}</div>}
                    {successMessage && <div className="text-green-500 text-sm text-center animate-pulse">{successMessage}</div>}
                </div>
                <div className="text-center mb-6">
                    {!showResendButton ? (
                        <div className="text-gray-600 text-sm">
                            Kodu tekrar gönder: <span className="font-semibold text-blue-600">{formatTime(timeLeft)}</span>
                        </div>
                    ) : (
                        <button onClick={handleResend} className="text-blue-600 hover:text-blue-800 font-medium text-sm underline transition-colors duration-200 hover:no-underline">
                            Kodu Tekrar Gönder
                        </button>
                    )}
                </div>
                <div className="flex gap-3 mb-6">
                    <button onClick={onClose} className="cursor-pointer flex-1 py-3 px-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-200 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-gray-200">
                        İptal
                    </button>
                    <button onClick={handleVerify} disabled={isVerifyDisabled} className={`cursor-pointer flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 ${isVerifyDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:from-blue-600 hover:to-purple-700 transform hover:-translate-y-1'}`}>
                        <div className="flex items-center justify-center gap-2">
                            {isLoading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                            <span>{isLoading ? 'Doğrulanıyor...' : 'Doğrula'}</span>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OTPCodeDialog;
