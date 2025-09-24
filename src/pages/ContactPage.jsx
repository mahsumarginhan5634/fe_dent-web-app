import React, { useEffect, useState } from 'react';
import { useInView } from '../custom-hooks/useInView';

const ContactPage = () => {
    const [fadeInPage, setFadeInPage] = useState(false);

    useEffect(() => {
        setTimeout(() => setFadeInPage(true), 100); // sayfa ilk açıldığında animasyon
    }, []);

    const [refLeft, isVisibleLeft] = useInView({ threshold: 0.2 });
    const [refRight, isVisibleRight] = useInView({ threshold: 0.2 });

    const handleContactForm = (e) => {
        e.preventDefault();
        alert('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız. 📧');
        e.target.reset();
    };

    const contactInfo = [
        { icon: "📧", text: "info@dentcare.com" },
        { icon: "📱", text: "+90 555 123 45 67" },
        { icon: "📍", text: "Bağdat Cad. No:123 Kadıköy/İstanbul" }
    ];

    const workingHours = [
        "Pazartesi-Cuma: 09:00-18:00",
        "Cumartesi: 09:00-15:00",
        "Pazar: Kapalı"
    ];

    const subjects = [
        { value: "", label: "Konu Seçiniz" },
        { value: "randevu", label: "Randevu Talebi" },
        { value: "bilgi", label: "Tedavi Bilgisi" },
        { value: "fiyat", label: "Fiyat Bilgisi" },
        { value: "sikayet", label: "Şikayet/Öneri" },
        { value: "diger", label: "Diğer" }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">İletişim 📞</h1>
            <div className="grid md:grid-cols-2 gap-8">
                <div
                    ref={refLeft}
                    className={`bg-white rounded-xl shadow-lg p-8 transition-all duration-700 ease-out
                        ${fadeInPage && isVisibleLeft ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                >
                    <h3 className="text-xl font-semibold mb-4">Klinik Bilgileri</h3>
                    <div className="space-y-4">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="flex items-center">
                                <span className="text-2xl mr-3">{info.icon}</span>
                                <span>{info.text}</span>
                            </div>
                        ))}
                        <div className="flex items-center">
                            <span className="text-2xl mr-3">⏰</span>
                            <div>
                                {workingHours.map((hour, index) => (
                                    <div key={index}>{hour}</div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t">
                        <h4 className="font-semibold mb-3">Acil Durumlar</h4>
                        <p className="text-sm text-gray-600 mb-2">
                            Acil diş ağrısı ve travma durumlarında 7/24 ulaşabilirsiniz.
                        </p>
                        <div className="flex items-center">
                            <span className="text-xl mr-2">🚨</span>
                            <span className="font-semibold text-red-600">+90 555 999 88 77</span>
                        </div>
                    </div>
                </div>
                <div
                    ref={refRight}
                    className={`bg-white rounded-xl shadow-lg p-8 transition-all duration-700 ease-out
                        ${fadeInPage && isVisibleRight ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                >
                    <h3 className="text-xl font-semibold mb-4">Mesaj Gönderin</h3>
                    <form onSubmit={handleContactForm} className="space-y-4">
                        <input
                            type="text"
                            placeholder="Adınız Soyadınız"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                        <input
                            type="email"
                            placeholder="E-posta Adresiniz"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        />
                        <input
                            type="tel"
                            placeholder="Telefon Numaranız"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                            {subjects.map((subject) => (
                                <option key={subject.value} value={subject.value}>{subject.label}</option>
                            ))}
                        </select>
                        <textarea
                            placeholder="Mesajınız"
                            rows="4"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        ></textarea>
                        <button
                            type="submit"
                            className="cursor-pointer w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-300"
                        >
                            📧 Mesajı Gönder
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
