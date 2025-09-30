import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Paths } from "../route/paths.js";
import { useInView } from "../custom-hooks/useInView.js";

const AppointmentPanelPage = () => {
    const [activeTab, setActiveTab] = useState('daily');
    const [phoneSearch, setPhoneSearch] = useState('');
    const [showPatientResults, setShowPatientResults] = useState(false);
    const [dailyStats, setDailyStats] = useState({
        dailyTotal: 8,
        dailyCompleted: 5
    });

    const navigate = useNavigate();
    const [ref, isVisible] = useInView({ threshold: 0.1 });

    useEffect(() => {
        const updateStats = () => {
            setDailyStats({
                dailyTotal: Math.floor(Math.random() * 12) + 5,
                dailyCompleted: Math.floor(Math.random() * 8) + 3
            });
        };
        updateStats();
    }, []);

    const getCurrentDate = () => {
        return new Date().toLocaleDateString('tr-TR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const searchPatient = () => {
        if (phoneSearch.trim().length > 0) {
            setShowPatientResults(true);
        } else {
            setShowPatientResults(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            searchPatient();
        }
    };

    const TabButton = ({ tabId, children, isActive }) => (
        <button
            className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                isActive
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-blue-600'
            }`}
            onClick={() => setActiveTab(tabId)}
        >
            {children}
        </button>
    );

    const AppointmentCard = ({ patient, time, treatment, status, bgColor, textColor }) => (
        <div className="appointment-card bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:transform hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 ${bgColor} rounded-full flex items-center justify-center`}>
                    <span className={`${textColor} font-semibold`}>
                        {patient.name.split(' ').map(n => n[0]).join('')}
                    </span>
                </div>
                <div>
                    <h3 className="font-semibold text-gray-800">{patient.name}</h3>
                    <p className="text-gray-600 text-sm">Tel: {patient.phone}</p>
                    <p className="text-gray-500 text-sm">{treatment}</p>
                </div>
            </div>
            <div className="text-right">
                <div className="text-lg font-semibold text-gray-800">{time}</div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                    status === 'Tamamlandı' ? 'bg-green-100 text-green-800' :
                        status === 'Bekliyor' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-blue-100 text-blue-800'
                }`}>
                    {status}
                </span>
            </div>
        </div>
    );

    const AppointmentHistoryCard = ({ appointment }) => (
        <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <div className="font-semibold text-gray-800">{appointment.treatment}</div>
                    <div className="text-sm text-gray-600">{appointment.date} - {appointment.time}</div>
                    <div className={`text-xs mt-1 ${
                        appointment.status === 'Tamamlandı' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                        ✅ {appointment.status}
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-lg font-semibold text-gray-800">₺{appointment.price}</div>
                    {appointment.paid === appointment.price ? (
                        <div className="text-xs text-green-600">✅ Ödendi</div>
                    ) : (
                        <>
                            <div className="text-xs text-orange-600">⚠️ Kısmi Ödeme: ₺{appointment.paid}</div>
                            <div className="text-xs text-red-600 font-medium">Kalan: ₺{appointment.price - appointment.paid}</div>
                        </>
                    )}
                </div>
            </div>
            <div className="bg-gray-50 rounded p-3 text-sm">
                <div className="font-medium text-gray-700 mb-1">Yapılan Tedavi:</div>
                <div className="text-gray-600 mb-2">{appointment.treatmentDetails}</div>
                <div className="font-medium text-gray-700">Açıklama:</div>
                <div className="text-gray-600">{appointment.notes}</div>
            </div>
        </div>
    );

    const dailyAppointments = [
        {
            patient: { name: 'Ahmet Yılmaz', phone: '0532 123 4567' },
            time: '09:00',
            treatment: 'Kontrol Muayenesi',
            status: 'Tamamlandı',
            bgColor: 'bg-blue-100',
            textColor: 'text-blue-600'
        },
        {
            patient: { name: 'Fatma Kaya', phone: '0541 987 6543' },
            time: '10:30',
            treatment: 'Diş Çekimi',
            status: 'Bekliyor',
            bgColor: 'bg-purple-100',
            textColor: 'text-purple-600'
        },
        {
            patient: { name: 'Mehmet Özkan', phone: '0555 111 2233' },
            time: '14:00',
            treatment: 'Dolgu Tedavisi',
            status: 'Planlandı',
            bgColor: 'bg-green-100',
            textColor: 'text-green-600'
        }
    ];

    const allAppointments = [
        {
            patient: { name: 'Elif Korkmaz', initials: 'EK' },
            treatment: 'Kanal Tedavisi',
            date: '15 Aralık 2024',
            time: '16:00',
            bgColor: 'bg-red-100',
            textColor: 'text-red-600'
        },
        {
            patient: { name: 'Burak Tekin', initials: 'BT' },
            treatment: 'Protez Uygulaması',
            date: '14 Aralık 2024',
            time: '11:30',
            bgColor: 'bg-orange-100',
            textColor: 'text-orange-600'
        },
        {
            patient: { name: 'Selin Arslan', initials: 'SA' },
            treatment: 'Diş Temizliği',
            date: '13 Aralık 2024',
            time: '09:15',
            bgColor: 'bg-teal-100',
            textColor: 'text-teal-600'
        }
    ];

    const patientHistory = [
        {
            treatment: 'Kontrol Muayenesi',
            date: '16 Aralık 2024',
            time: '09:00',
            status: 'Tamamlandı',
            price: 200,
            paid: 200,
            treatmentDetails: 'Genel kontrol muayenesi, diş taşı temizliği yapıldı. Üst sol azı dişinde küçük çürük tespit edildi.',
            notes: 'Hasta düzenli kontrollere gelmeye devam etmeli. Bir sonraki randevuda dolgu tedavisi planlandı.'
        },
        {
            treatment: 'Dolgu Tedavisi',
            date: '28 Kasım 2024',
            time: '14:30',
            status: 'Tamamlandı',
            price: 450,
            paid: 200,
            treatmentDetails: 'Üst sol 1. azı dişine kompozit dolgu uygulandı. Lokal anestezi kullanıldı.',
            notes: 'Tedavi başarılı şekilde tamamlandı. İlk 24 saat sert yiyeceklerden kaçınması önerildi. Kalan ödeme için hatırlatma yapılacak.'
        },
        {
            treatment: 'Kanal Tedavisi (1. Seans)',
            date: '10 Kasım 2024',
            time: '16:00',
            status: 'Tamamlandı',
            price: 800,
            paid: 200,
            treatmentDetails: 'Alt sağ 1. azı dişine kanal tedavisi başlandı. Kök kanalları temizlendi ve genişletildi.',
            notes: 'İlk seans tamamlandı. Geçici dolgu yapıldı. 2. seans için 1 hafta sonra randevu verildi. Ağrı kesici reçete edildi.'
        },
        {
            treatment: 'İlk Muayene',
            date: '15 Mart 2024',
            time: '10:00',
            status: 'Tamamlandı',
            price: 150,
            paid: 150,
            treatmentDetails: 'İlk muayene ve panoramik röntgen çekimi. Genel ağız sağlığı değerlendirmesi yapıldı.',
            notes: 'Hasta dosyası oluşturuldu. Tedavi planı hazırlandı. Öncelikle diş taşı temizliği önerildi.'
        }
    ];

    const documents = [
        { name: 'Panoramik Röntgen', date: '16 Aralık 2024', icon: '📄', bgColor: 'bg-red-100', textColor: 'text-red-600' },
        { name: 'Tedavi Planı', date: '28 Kasım 2024', icon: '📋', bgColor: 'bg-green-100', textColor: 'text-green-600' },
        { name: 'Anamnez Formu', date: '15 Mart 2024', icon: '📝', bgColor: 'bg-blue-100', textColor: 'text-blue-600' }
    ];

    const totalDebt = patientHistory.reduce((total, appointment) =>
        total + (appointment.price - appointment.paid), 0
    );

    return (
        <div
            ref={ref}
            className={`bg-gradient-to-br from-blue-50 rounded-lg to-indigo-100 min-h-screen min-w-5xl max-w-5xl transition-all duration-1000 ease-out transform ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
        >
            <div className="container mx-auto p-2">
                {/* Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">🦷 Diş Hekimliği Randevu Paneli</h1>
                            <p className="text-gray-600 mt-2">Randevu yönetimi ve hasta takip sistemi</p>
                        </div>
                        <div className="text-right">
                            <div className="text-sm text-gray-500">Bugün</div>
                            <div className="text-lg font-semibold text-blue-600">{getCurrentDate()}</div>
                            <div>
                                <button
                                    onClick={() => navigate(Paths.TAKE_APPOINTMENTS_PAGE)}
                                    type="submit"
                                    className="p-5 cursor-pointer text-[white] mt-6 w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 font-medium hover:bg-[gray] disabled:opacity-60"
                                >
                                    Randevu Oluştur +
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tab Navigation */}
                <div className="bg-white rounded-xl shadow-lg mb-8">
                    <div className="flex border-b border-gray-200">
                        <TabButton tabId="daily" isActive={activeTab === 'daily'}>
                            📅 Günlük Randevular
                        </TabButton>
                        <TabButton tabId="all" isActive={activeTab === 'all'}>
                            📊 Tüm Randevular
                        </TabButton>
                        <TabButton tabId="patient" isActive={activeTab === 'patient'}>
                            👤 Hasta Arama
                        </TabButton>
                    </div>

                    {/* Daily Appointments Tab */}
                    {activeTab === 'daily' && (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Bugünkü Randevular</h2>
                                <div className="flex gap-4">
                                    <div className="bg-green-100 px-4 py-2 rounded-lg">
                                        <span
                                            className="text-green-800 font-medium">Toplam: {dailyStats.dailyTotal}</span>
                                    </div>
                                    <div className="bg-blue-100 px-4 py-2 rounded-lg">
                                        <span
                                            className="text-blue-800 font-medium">Tamamlanan: {dailyStats.dailyCompleted}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-4">
                                {dailyAppointments.map((appointment, index) => (
                                    <AppointmentCard key={index} {...appointment} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* All Appointments Tab */}
                    {activeTab === 'all' && (
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">Tüm Randevular</h2>
                                <div className="flex gap-4">
                                    <select className="border border-gray-300 rounded-lg px-3 py-2">
                                        <option>Bu Hafta</option>
                                        <option>Bu Ay</option>
                                        <option>Son 3 Ay</option>
                                    </select>
                                    <div className="bg-indigo-100 px-4 py-2 rounded-lg">
                                        <span className="text-indigo-800 font-medium">Toplam: 156 Randevu</span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid gap-3">
                                {allAppointments.map((appointment, index) => (
                                    <div key={index}
                                         className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div
                                                className={`w-10 h-10 ${appointment.bgColor} rounded-full flex items-center justify-center`}>
                        <span className={`${appointment.textColor} font-semibold text-sm`}>
                          {appointment.patient.initials}
                        </span>
                                            </div>
                                            <div>
                                                <h3 className="font-medium text-gray-800">{appointment.patient.name}</h3>
                                                <p className="text-gray-500 text-sm">{appointment.treatment}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm text-gray-600">{appointment.date}</div>
                                            <div className="text-sm font-medium">{appointment.time}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Patient Search Tab */}
                    {activeTab === 'patient' && (
                        <div className="p-6">
                            <div className="mb-6">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4">Hasta Arama ve Geçmiş</h2>
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <input
                                            type="text"
                                            value={phoneSearch}
                                            onChange={(e) => setPhoneSearch(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                            placeholder="Telefon numarası ile hasta ara..."
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                                        />
                                    </div>
                                    <button
                                        onClick={searchPatient}
                                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        🔍 Ara
                                    </button>
                                </div>
                            </div>

                            {showPatientResults ? (
                                <div>
                                    <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div
                                                className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                                <span className="text-blue-600 font-bold text-lg">AY</span>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-semibold text-gray-800">Ahmet Yılmaz</h3>
                                                <p className="text-gray-600">Tel: 0532 123 4567</p>
                                                <p className="text-gray-500">Kayıt Tarihi: 15 Mart 2024</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        {/* Appointment History */}
                                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                                            <div className="flex justify-between items-center mb-4">
                                                <h3 className="text-lg font-semibold text-gray-800">📅 Randevu
                                                    Geçmişi</h3>
                                                <div className="text-right">
                                                    <div className="text-sm text-gray-500">Toplam Borç</div>
                                                    <div className="text-lg font-bold text-red-600">₺{totalDebt}</div>
                                                </div>
                                            </div>
                                            <div className="space-y-4">
                                                {patientHistory.map((appointment, index) => (
                                                    <AppointmentHistoryCard key={index} appointment={appointment}/>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Documents */}
                                        <div className="bg-white rounded-lg border border-gray-200 p-6">
                                            <h3 className="text-lg font-semibold text-gray-800 mb-4">📄 Dökümanlar</h3>
                                            <div className="space-y-3">
                                                {documents.map((doc, index) => (
                                                    <div key={index}
                                                         className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                                        <div className="flex items-center gap-3">
                                                            <div
                                                                className={`w-8 h-8 ${doc.bgColor} rounded flex items-center justify-center`}>
                                                                <span
                                                                    className={`${doc.textColor} text-xs`}>{doc.icon}</span>
                                                            </div>
                                                            <div>
                                                                <div
                                                                    className="font-medium text-gray-800">{doc.name}</div>
                                                                <div className="text-xs text-gray-500">{doc.date}</div>
                                                            </div>
                                                        </div>
                                                        <button
                                                            className="text-blue-600 hover:text-blue-800 text-sm">Görüntüle
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12 text-gray-500">
                                    <div className="text-4xl mb-4">🔍</div>
                                    <p>Hasta aramak için telefon numarası girin</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AppointmentPanelPage;
