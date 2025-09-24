import React from 'react';

const NotFoundPage = ({ onNavigate }) => {
    const handleGoHome = () => {
        onNavigate('home');
    };

    const handleGoBack = () => {
        window.history.back();
    };

    return (
        <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white rounded-xl shadow-lg p-12">
                {/* 404 Animation */}
                <div className="mb-8">
                    <div className="text-9xl font-bold text-gray-300 mb-4 animate-bounce">
                        4🦷4
                    </div>
                    <div className="text-6xl mb-6">
                        <span className="animate-pulse">😵</span>
                    </div>
                </div>

                {/* Error Message */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Oops! Sayfa Bulunamadı
                    </h1>
                    <p className="text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
                        Aradığınız sayfa diş ağrısı gibi kaybolmuş görünüyor!
                        Belki yanlış bir linke tıkladınız ya da sayfa taşınmış olabilir.
                    </p>
                </div>

                {/* Fun Messages */}
                <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6 mb-8">
                    <div className="grid md:grid-cols-3 gap-4 text-center">
                        <div className="p-4">
                            <div className="text-3xl mb-2">🔍</div>
                            <p className="text-sm text-gray-600">
                                Sayfa aramaya çıktı ama henüz dönmedi
                            </p>
                        </div>
                        <div className="p-4">
                            <div className="text-3xl mb-2">🦷</div>
                            <p className="text-sm text-gray-600">
                                Belki diş hekimi kontrolünde
                            </p>
                        </div>
                        <div className="p-4">
                            <div className="text-3xl mb-2">🏠</div>
                            <p className="text-sm text-gray-600">
                                Ana sayfaya dönmek en güvenli seçenek
                            </p>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                    <button
                        onClick={handleGoHome}
                        className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                        🏠 Ana Sayfaya Dön
                    </button>
                    <button
                        onClick={handleGoBack}
                        className="bg-gray-100 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-200 transition-all duration-300 border border-gray-300"
                    >
                        ⬅️ Geri Git
                    </button>
                </div>

                {/* Quick Links */}
                <div className="border-t pt-8">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        Popüler Sayfalarımız
                    </h3>
                    <div className="flex flex-wrap justify-center gap-3">
                        <button
                            onClick={() => onNavigate('appointment')}
                            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors duration-300 text-sm"
                        >
                            📅 Randevu Al
                        </button>
                        <button
                            onClick={() => onNavigate('services')}
                            className="bg-teal-100 text-teal-700 px-4 py-2 rounded-lg hover:bg-teal-200 transition-colors duration-300 text-sm"
                        >
                            🦷 Tedavilerimiz
                        </button>
                        <button
                            onClick={() => onNavigate('contact')}
                            className="bg-purple-100 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-200 transition-colors duration-300 text-sm"
                        >
                            📞 İletişim
                        </button>
                        <button
                            onClick={() => onNavigate('about')}
                            className="bg-green-100 text-green-700 px-4 py-2 rounded-lg hover:bg-green-200 transition-colors duration-300 text-sm"
                        >
                            👨‍⚕️ Hakkımızda
                        </button>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                        <strong>Yardıma mı ihtiyacınız var?</strong><br />
                        📞 0555 123 45 67 | 📧 info@dentcare.com
                    </p>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="fixed top-20 left-10 text-4xl animate-bounce opacity-20 pointer-events-none">
                🦷
            </div>
            <div className="fixed top-40 right-20 text-3xl animate-pulse opacity-20 pointer-events-none">
                😊
            </div>
            <div className="fixed bottom-20 left-20 text-5xl animate-bounce opacity-20 pointer-events-none" style={{animationDelay: '1s'}}>
                ✨
            </div>
        </div>
    );
};

export default NotFoundPage;