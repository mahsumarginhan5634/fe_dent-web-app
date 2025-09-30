import React from "react";
import { useNavigate } from "react-router-dom";
import { Paths } from "../route/paths.js";
import { useInView } from "../custom-hooks/useInView.js";

const HomePage = () => {
    const [currentSlide, setCurrentSlide] = React.useState(0);
    const [isVisible, setIsVisible] = React.useState(false);
    const [slideAnimation, setSlideAnimation] = React.useState("animate-slide-in");
    const navigate = useNavigate();

    // scroll animasyonu için ref'ler
    const [statsRef, statsVisible] = useInView();
    const [servicesRef, servicesVisible] = useInView();
    const [whyRef, whyVisible] = useInView();
    const [testRef, testVisible] = useInView();
    const [ctaRef, ctaVisible] = useInView();

    React.useEffect(() => {
        setIsVisible(true);
        const interval = setInterval(() => {
            setSlideAnimation("animate-slide-out");
            setTimeout(() => {
                setCurrentSlide((prev) => (prev + 1) % 3);
                setSlideAnimation("animate-slide-in");
            }, 300);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const heroSlides = [
        {
            title: "Sağlıklı Gülüşler İçin Buradayız! 😊",
            subtitle:
                "Modern teknoloji ve uzman kadromuzla diş sağlığınız için en kaliteli hizmeti sunuyoruz.",
            icon: "🦷",
            gradient: "from-blue-600 to-teal-600",
        },
        {
            title: "Estetik Diş Tedavileri ✨",
            subtitle:
                "Gülüşünüzü güzelleştiren son teknoloji estetik tedavilerle hayalinizdeki gülüşe kavuşun.",
            icon: "✨",
            gradient: "from-purple-600 to-pink-600",
        },
        {
            title: "Ağrısız Tedavi Garantisi 🌟",
            subtitle:
                "Modern anestezi yöntemleri ve deneyimli kadromuzla tamamen ağrısız tedavi deneyimi.",
            icon: "🌟",
            gradient: "from-green-600 to-blue-600",
        },
    ];

    const services = [
        {
            icon: "🦷",
            title: "Genel Diş Tedavisi",
            description: "Kapsamlı muayene ve temel tedaviler",
            features: ["Dolgu tedavisi", "Diş temizliği", "Kanal tedavisi"],
        },
        {
            icon: "✨",
            title: "Estetik Diş Hekimliği",
            description: "Gülüşünüzü güzelleştiren tedaviler",
            features: ["Diş beyazlatma", "Porselen laminat", "Gülüş tasarımı"],
        },
        {
            icon: "🔧",
            title: "Ortodonti",
            description: "Diş ve çene düzensizliklerinin tedavisi",
            features: ["Metal braketler", "Şeffaf braketler", "Invisalign"],
        },
        {
            icon: "🔩",
            title: "İmplant Tedavisi",
            description: "Eksik dişler için kalıcı çözümler",
            features: ["Tek diş implantı", "All-on-4", "Kemik greftleri"],
        },
    ];

    const stats = [
        { number: "15000+", label: "Mutlu Hasta", icon: "😊" },
        { number: "8", label: "Yıllık Deneyim", icon: "📅" },
        { number: "3", label: "Uzman Doktor", icon: "👨‍⚕️" },
        { number: "99%", label: "Memnuniyet", icon: "⭐" },
    ];

    const testimonials = [
        {
            name: "Ayşe Yılmaz",
            text: "Diş beyazlatma işlemi harika oldu! Personel çok ilgili ve profesyonel.",
            rating: 5,
            treatment: "Diş Beyazlatma",
        },
        {
            name: "Mehmet Kaya",
            text: "İmplant tedavim mükemmel geçti. Hiç ağrı hissetmedim, teşekkürler!",
            rating: 5,
            treatment: "İmplant Tedavisi",
        },
        {
            name: "Fatma Demir",
            text: "Ortodonti tedavim süresince her zaman destek oldular. Sonuç harika!",
            rating: 5,
            treatment: "Ortodonti",
        },
    ];

    return (
        <div className="space-y-16">
            {/* Hero */}
            <div
                className={`relative overflow-hidden rounded-2xl transition-all duration-1000 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
            >
                <div
                    className={`relative bg-gradient-to-r ${heroSlides[currentSlide].gradient} p-12 text-white rounded-2xl min-h-[400px] flex flex-col justify-center items-center text-center transition-all duration-1000 ${slideAnimation}`}
                >
                    <div className="text-6xl mb-6">{heroSlides[currentSlide].icon}</div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        {heroSlides[currentSlide].title}
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mb-8">
                        {heroSlides[currentSlide].subtitle}
                    </p>
                    <button
                        onClick={() => navigate(Paths.TAKE_APPOINTMENTS_PAGE)}
                        className="cursor-pointer bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300"
                    >
                        Randevu Al
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div
                ref={statsRef}
                className={`bg-white rounded-2xl shadow-lg p-8 transition-all duration-700 transform ${
                    statsVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center group hover:scale-105 transition-transform duration-300"
                        >
                            <div className="text-4xl mb-2 group-hover:animate-bounce">
                                {stat.icon}
                            </div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">
                                {stat.number}
                            </div>
                            <div className="text-gray-600 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Services */}
            <div
                ref={servicesRef}
                className={`transition-all duration-700 transform ${
                    servicesVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Tedavi Hizmetlerimiz 🦷
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Modern teknoloji ve uzman kadromuzla size en iyi diş sağlığı
                        hizmetini sunuyoruz
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="cursor-pointer bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-t-4 border-blue-500"
                        >
                            <div className="text-4xl mb-4 animate-pulse">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <ul className="text-sm text-gray-500 space-y-1">
                                {service.features.map((f, i) => (
                                    <li key={i} className="flex items-center">
                                        <span className="text-green-500 mr-2">✓</span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                            <button
                                onClick={() => navigate(Paths.SERVICES)}
                                className="cursor-pointer mt-4 w-full bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors duration-300 text-sm font-medium"
                            >
                                Detayları Gör
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Why Choose Us */}
            <div
                ref={whyRef}
                className={`bg-gradient-to-r from-blue-50 to-teal-50 rounded-2xl p-12 transition-all duration-700 transform ${
                    whyVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
                    Neden Bizi Tercih Etmelisiniz? 🤔
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-3xl mb-4">👨‍⚕️</div>
                        <h3 className="font-semibold text-xl mb-3">Uzman Kadro</h3>
                        <p className="text-gray-600">
                            Alanında deneyimli uzman hekimlerimizle güvenilir tedavi.
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-3xl mb-4">⚡</div>
                        <h3 className="font-semibold text-xl mb-3">Hızlı Randevu</h3>
                        <p className="text-gray-600">
                            Online randevu sistemi ile kolay ve hızlı işlem.
                        </p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <div className="text-3xl mb-4">🏥</div>
                        <h3 className="font-semibold text-xl mb-3">Modern Klinik</h3>
                        <p className="text-gray-600">
                            Son teknoloji ekipmanlarla donatılmış hijyenik ortam.
                        </p>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div
                ref={testRef}
                className={`transition-all duration-700 transform ${
                    testVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Hasta Yorumları 💬
                    </h2>
                    <p className="text-xl text-gray-600">
                        Mutlu hastalarımızın deneyimleri
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                    {t.name.charAt(0)}
                                </div>
                                <div className="ml-3">
                                    <h4 className="font-semibold">{t.name}</h4>
                                    <p className="text-sm text-gray-500">{t.treatment}</p>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                {[...Array(t.rating)].map((_, i) => (
                                    <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                                ))}
                            </div>
                            <p className="text-gray-600 italic">"{t.text}"</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div
                ref={ctaRef}
                className={`bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-12 text-center text-white transition-all duration-700 transform ${
                    ctaVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                }`}
            >
                <h2 className="text-4xl font-bold mb-4">Hemen Randevunuzu Alın 📅</h2>
                <p className="text-xl mb-8">
                    Sağlıklı ve mutlu gülüşler için ilk adımı atın
                </p>
                <button
                    onClick={() => navigate(Paths.TAKE_APPOINTMENTS_PAGE)}
                    className="cursor-pointer bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-300"
                >
                    Randevu Al
                </button>
            </div>
        </div>
    );
};

export default HomePage;
