import React from 'react';

const AboutUsPage = () => {
    const [activeTab, setActiveTab] = React.useState('story');
    const [fade, setFade] = React.useState(false);

    const doctors = [
        {
            name: "Dr. Ahmet Yılmaz",
            specialty: "Genel Diş Hekimi & Klinik Direktörü",
            icon: "👨‍⚕️",
            experience: "15 yıl",
            education: "İstanbul Üniversitesi Diş Hekimliği Fakültesi",
            specialties: ["Genel Diş Tedavisi", "Kanal Tedavisi", "Diş Çekimi", "Protez Tedavisi"],
            description: "Alanında 15 yıllık deneyime sahip Dr. Yılmaz, hasta memnuniyetini ön planda tutarak modern tedavi yöntemleri uygular."
        },
        {
            name: "Dr. Ayşe Kaya",
            specialty: "Ortodonti Uzmanı",
            icon: "👩‍⚕️",
            experience: "12 yıl",
            education: "Hacettepe Üniversitesi Ortodonti Doktorası",
            specialties: ["Metal Braketler", "Şeffaf Braketler", "Invisalign", "Çocuk Ortodontisi"],
            description: "Ortodonti alanında uzman Dr. Kaya, çocuklar ve yetişkinler için en uygun tedavi planlarını hazırlar."
        },
        {
            name: "Dr. Mehmet Demir",
            specialty: "Oral İmplantoloji Uzmanı",
            icon: "👨‍⚕️",
            experience: "10 yıl",
            education: "Ankara Üniversitesi İmplantoloji Uzmanlığı",
            specialties: ["Tek Diş İmplantı", "All-on-4", "Kemik Greftleri", "Sinüs Lifting"],
            description: "İmplant cerrahisi konusunda uzman Dr. Demir, son teknoloji yöntemlerle güvenli operasyonlar gerçekleştirir."
        }
    ];

    const achievements = [
        { icon: "🏆", title: "Kalite Ödülü 2023", description: "Hasta Memnuniyeti Kategorisi" },
        { icon: "⭐", title: "5 Yıldız Değerlendirme", description: "Google ve Doctorstakvim" },
        { icon: "🎖️", title: "ISO 9001 Sertifikası", description: "Kalite Yönetim Sistemi" },
        { icon: "🔬", title: "Teknoloji Lideri", description: "Modern Ekipman Kullanımı" }
    ];

    const facilities = [
        { icon: "🏥", title: "Modern Klinik", description: "Son teknoloji ekipmanlarla donatılmış 5 tedavi odası" },
        { icon: "🔬", title: "Dijital Röntgen", description: "Düşük radyasyon, yüksek kalite görüntüleme sistemi" },
        { icon: "💻", title: "3D Planlama", description: "İmplant ve ortodonti tedavileri için 3D modelleme" },
        { icon: "🦷", title: "CAD/CAM Sistemi", description: "Aynı gün porselen restorasyon imkanı" },
        { icon: "😴", title: "Sedasyon", description: "Anksiyeteli hastalar için güvenli sedasyon seçenekleri" },
        { icon: "🧼", title: "Sterilizasyon", description: "Avrupa standartlarında sterilizasyon protokolleri" }
    ];

    const timeline = [
        { year: "2015", event: "DentCare Kliniği'nin kuruluşu", icon: "🏗️" },
        { year: "2017", event: "İkinci tedavi odasının açılışı", icon: "🏥" },
        { year: "2019", event: "3D görüntüleme sisteminin kurulumu", icon: "🔬" },
        { year: "2021", event: "CAD/CAM laboratuvarının açılışı", icon: "💻" },
        { year: "2023", event: "Kalite ödülü ve 15.000+ hasta", icon: "🏆" }
    ];

    const values = [
        { icon: "❤️", title: "Hasta Odaklılık", description: "Her hastamızı ailemizin bir ferdi gibi görür, kişisel ihtiyaçlarına özel çözümler sunarız." },
        { icon: "🔬", title: "Bilimsel Yaklaşım", description: "Kanıta dayalı tıp prensiplerine uygun, güncel tedavi protokollerini uygularız." },
        { icon: "🤝", title: "Güven", description: "Şeffaf iletişim ve dürüst yaklaşımla hastalarımızla uzun vadeli güven ilişkisi kurarız." },
        { icon: "🎯", title: "Mükemmellik", description: "Sürekli eğitim ve gelişimle kendimizi yeniler, en yüksek kalite standartlarını hedefleriz." }
    ];

    const tabContent = {
        story: (
            <div className={`space-y-6 transition-all duration-700 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
                <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Hikayemiz 📖</h3>
                    <p className="text-gray-700 mb-4">
                        DentCare Kliniği, 2015 yılında Dr. Ahmet Yılmaz'ın "her hastaya özel, kaliteli diş sağlığı hizmeti" vizyonuyla kuruldu.
                        Küçük bir klinik olarak başlayan yolculuğumuz, bugün 3 uzman doktor ve modern teknolojilerle donatılmış
                        5 tedavi odasına sahip bir sağlık merkezi haline geldi.
                    </p>
                    <p className="text-gray-700">
                        8 yıllık deneyimimizde 15.000'den fazla hastamıza hizmet verdik. Her geçen gün büyüyen ailemizde,
                        hasta memnuniyeti ve kaliteli hizmet anlayışımızdan asla ödün vermedik. Bugün İstanbul'un en güvenilir
                        diş sağlığı merkezlerinden biri olmanın gururunu yaşıyoruz.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h4 className="text-xl font-semibold text-blue-600 mb-3">🎯 Misyonumuz</h4>
                        <p className="text-gray-600">
                            Hastalarımızın diş sağlığını korumak ve geliştirmek, sağlıklı gülüşler kazandırmak için
                            en iyi tedavi yöntemlerini uygulamak. Modern teknoloji ve deneyimli kadromuzla,
                            her hastamıza kişiselleştirilmiş çözümler sunmak.
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6">
                        <h4 className="text-xl font-semibold text-teal-600 mb-3">🚀 Vizyonumuz</h4>
                        <p className="text-gray-600">
                            Diş sağlığı alanında öncü bir klinik olarak, teknoloji ve deneyimi birleştirerek
                            mükemmel hasta memnuniyeti sağlamak. Türkiye'nin en güvenilir ve yenilikçi
                            diş sağlığı merkezi olmak.
                        </p>
                    </div>
                </div>
                <div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-4">📅 Tarihçemiz</h4>
                    <div className="space-y-4">
                        {timeline.map((item, index) => (
                            <div key={index} className="flex items-center bg-white rounded-lg shadow-sm p-4">
                                <div className="text-2xl mr-4">{item.icon}</div>
                                <div className="flex-1">
                                    <div className="font-semibold text-blue-600">{item.year}</div>
                                    <div className="text-gray-700">{item.event}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
        team: (
            <div className={`space-y-6 transition-all duration-700 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Uzman Kadromuz 👨‍⚕️</h3>
                    <p className="text-gray-600">Alanında uzman, deneyimli doktorlarımızla hizmetinizdeyiz</p>
                </div>
                <div className="grid gap-6">
                    {doctors.map((doctor, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                            <div className="flex flex-col md:flex-row items-start gap-6">
                                <div className="text-center md:text-left">
                                    <div className="text-6xl mb-3">{doctor.icon}</div>
                                    <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                        {doctor.experience} deneyim
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-2xl font-bold text-gray-800 mb-2">{doctor.name}</h4>
                                    <p className="text-lg text-blue-600 font-semibold mb-3">{doctor.specialty}</p>
                                    <p className="text-gray-600 mb-4">{doctor.description}</p>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <h5 className="font-semibold text-gray-800 mb-2">🎓 Eğitim</h5>
                                            <p className="text-sm text-gray-600">{doctor.education}</p>
                                        </div>
                                        <div>
                                            <h5 className="font-semibold text-gray-800 mb-2">⚕️ Uzmanlık Alanları</h5>
                                            <div className="flex flex-wrap gap-1">
                                                {doctor.specialties.map((specialty, idx) => (
                                                    <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                                                        {specialty}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ),
        facilities: (
            <div className={`space-y-6 transition-all duration-700 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Teknoloji & Olanaklar 🏥</h3>
                    <p className="text-gray-600">Modern ekipmanlar ve son teknoloji ile donatılmış kliniğimiz</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {facilities.map((facility, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                            <div className="text-4xl mb-4">{facility.icon}</div>
                            <h4 className="text-lg font-semibold text-gray-800 mb-2">{facility.title}</h4>
                            <p className="text-gray-600 text-sm">{facility.description}</p>
                        </div>
                    ))}
                </div>
                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-4">🏆 Başarılarımız</h4>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {achievements.map((achievement, index) => (
                            <div key={index} className="text-center bg-white rounded-lg p-4">
                                <div className="text-3xl mb-2">{achievement.icon}</div>
                                <h5 className="font-semibold text-gray-800 mb-1">{achievement.title}</h5>
                                <p className="text-sm text-gray-600">{achievement.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        ),
        values: (
            <div className={`space-y-6 transition-all duration-700 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}>
                <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Değerlerimiz 💎</h3>
                    <p className="text-gray-600">Çalışma prensipleri ve değerlerimiz</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    {values.map((value, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
                            <div className="flex items-start gap-4">
                                <div className="text-4xl">{value.icon}</div>
                                <div>
                                    <h4 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h4>
                                    <p className="text-gray-600">{value.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-4">📊 Rakamlarla DentCare</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        <div>
                            <div className="text-3xl font-bold text-purple-600">15,000+</div>
                            <div className="text-sm text-gray-600">Mutlu Hasta</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-blue-600">8</div>
                            <div className="text-sm text-gray-600">Yıllık Deneyim</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-teal-600">99%</div>
                            <div className="text-sm text-gray-600">Memnuniyet Oranı</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-green-600">5</div>
                            <div className="text-sm text-gray-600">Tedavi Odası</div>
                        </div>
                    </div>
                </div>
            </div>
        )
    };

    const handleTabChange = (tab) => {
        setFade(false);
        setTimeout(() => {
            setActiveTab(tab);
            setFade(true);
        }, 150);
    };

    React.useEffect(() => {
        setTimeout(() => setFade(true), 100);
    }, []);

    return (
        <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Hakkımızda 👨‍⚕️</h1>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                    2015'ten beri diş sağlığı alanında hizmet veren DentCare Kliniği,
                    modern teknoloji ve uzman kadrosuyla güvenilir çözümler sunuyor.
                </p>
            </div>
            <div className="bg-white rounded-xl w-5xl flex flex-wrap shadow-lg mb-8">
                <div className="flex flex-wrap border-b">
                    <button
                        onClick={() => handleTabChange('story')}
                        className={`cursor-pointer px-6 py-4 font-medium transition-colors duration-300 ${activeTab === 'story' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
                    >
                        📖 Hikayemiz
                    </button>
                    <button
                        onClick={() => handleTabChange('team')}
                        className={`cursor-pointer px-6 py-4 font-medium transition-colors duration-300 ${activeTab === 'team' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
                    >
                        👨‍⚕️ Ekibimiz
                    </button>
                    <button
                        onClick={() => handleTabChange('facilities')}
                        className={`cursor-pointer px-6 py-4 font-medium transition-colors duration-300 ${activeTab === 'facilities' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
                    >
                        🏥 Olanaklar
                    </button>
                    <button
                        onClick={() => handleTabChange('values')}
                        className={`cursor-pointer px-6 py-4 font-medium transition-colors duration-300 ${activeTab === 'values' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
                    >
                        💎 Değerlerimiz
                    </button>
                </div>
                <div className="p-8">
                    {tabContent[activeTab]}
                </div>
            </div>
        </div>
    );
};

export default AboutUsPage;
