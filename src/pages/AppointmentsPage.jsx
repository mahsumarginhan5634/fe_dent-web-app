import React, { useEffect, useState } from 'react';
import { useInView } from '../custom-hooks/useInView';

const AppointmentsPage = () => {
    const [fadeIn, setFadeIn] = useState(false);

    useEffect(() => {
        window.scroll({ top: 0, left: 0, behavior: "smooth" });
        setTimeout(() => setFadeIn(true), 100); // sayfa ilk açıldığında animasyon
    }, []);

    const handleAppointment = (e) => {
        e.preventDefault();
        alert('Randevu talebiniz başarıyla alındı! 📅\nEn kısa sürede sizi arayarak randevunuzu onaylayacağız. Teşekkürler! 🦷');
        e.target.reset();
    };

    const treatmentTypes = [
        { value: "", label: "Seçiniz" },
        { value: "genel", label: "Genel Muayene" },
        { value: "dolgu", label: "Diş Dolgusu" },
        { value: "kanal", label: "Kanal Tedavisi" },
        { value: "cekim", label: "Diş Çekimi" },
        { value: "temizlik", label: "Diş Temizliği" },
        { value: "beyazlatma", label: "Diş Beyazlatma" },
        { value: "ortodonti", label: "Ortodonti" },
        { value: "implant", label: "İmplant" },
        { value: "protez", label: "Protez" },
        { value: "estetik", label: "Estetik Diş Hekimliği" }
    ];

    const doctors = [
        { value: "", label: "Fark etmez" },
        { value: "ahmet", label: "Dr. Ahmet Yılmaz" },
        { value: "ayse", label: "Dr. Ayşe Kaya" },
        { value: "mehmet", label: "Dr. Mehmet Demir" }
    ];

    const timeSlots = [
        { value: "", label: "Fark etmez" },
        { value: "09:00", label: "09:00" },
        { value: "10:00", label: "10:00" },
        { value: "11:00", label: "11:00" },
        { value: "14:00", label: "14:00" },
        { value: "15:00", label: "15:00" },
        { value: "16:00", label: "16:00" },
        { value: "17:00", label: "17:00" }
    ];

    const [ref, isVisible] = useInView({ threshold: 0.2 });

    return (
        <div className="max-w-2xl mx-auto px-4">
            <div
                ref={ref}
                className={`bg-white rounded-xl shadow-lg p-8 transition-all duration-700 ease-out
                    ${fadeIn && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}
            >
                <h1 className="text-3xl font-bold text-center text-gray-900 mb-6">Randevu Al 📅</h1>
                <p className="text-center text-gray-600 mb-8">
                    Size en uygun tarih ve saatte randevunuzu alın. Uzman diş hekimlerimiz sizi bekliyor.
                </p>
                <form onSubmit={handleAppointment} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad *</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Telefon *</label>
                            <input
                                type="tel"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                        <input
                            type="email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tedavi Türü *</label>
                            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                                {treatmentTypes.map((type) => (
                                    <option key={type.value} value={type.value}>{type.label}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Doktor Tercihi</label>
                            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                {doctors.map((doctor) => (
                                    <option key={doctor.value} value={doctor.value}>{doctor.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tercih Edilen Tarih *</label>
                            <input
                                type="date"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tercih Edilen Saat</label>
                            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                {timeSlots.map((slot) => (
                                    <option key={slot.value} value={slot.value}>{slot.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Ek Notlar</label>
                        <textarea
                            rows="3"
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Özel durumlar, alerji bilgileri vb."
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        className="cursor-pointer w-full bg-gradient-to-r from-blue-600 to-teal-600 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-teal-700 transition-all duration-300 font-semibold"
                    >
                        📅 Randevu Talebini Gönder
                    </button>
                </form>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                        <strong>📞 Acil durumlar için:</strong> 0555 123 45 67<br />
                        <strong>⏰ Çalışma saatleri:</strong> Pazartesi-Cuma 09:00-18:00, Cumartesi 09:00-15:00
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AppointmentsPage;
