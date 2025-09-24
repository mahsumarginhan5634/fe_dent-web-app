import React, { useState, useEffect } from 'react';
import { useInView } from '../custom-hooks/useInView'; // hook'u kendi dosyanızdan import edin

const TreatmentsPage = () => {
    const services = [
        {
            icon: "🦷",
            title: "Genel Diş Tedavisi",
            description: "Rutin kontroller, dolgu ve temel diş bakım hizmetleri.",
            items: ["Diş dolguları", "Diş temizliği", "Kanal tedavisi", "Diş çekimi"]
        },
        {
            icon: "✨",
            title: "Estetik Diş Hekimliği",
            description: "Gülüşünüzü güzelleştiren estetik tedaviler.",
            items: ["Diş beyazlatma", "Porselen laminat", "Kompozit bonding", "Gülüş tasarımı"]
        },
        {
            icon: "🔧",
            title: "Ortodonti",
            description: "Diş ve çene düzensizliklerinin tedavisi.",
            items: ["Metal braketler", "Şeffaf braketler", "Invisalign", "Çocuk ortodontisi"]
        },
        {
            icon: "🔩",
            title: "İmplant Tedavisi",
            description: "Eksik dişlerin yerine kalıcı çözümler.",
            items: ["Tek diş implantı", "Çoklu implant", "All-on-4", "Kemik greftleri"]
        },
        {
            icon: "👑",
            title: "Protez Tedavisi",
            description: "Sabit ve hareketli protez çözümleri.",
            items: ["Tam protez", "Parsiyel protez", "Köprü protez", "İmplant üstü protez"]
        },
        {
            icon: "🩺",
            title: "Ağız Cerrahisi",
            description: "Cerrahi müdahale gerektiren tedaviler.",
            items: ["20 yaş dişi çekimi", "Kist operasyonları", "Gömülü diş çekimi", "Diş eti cerrahisi"]
        }
    ];

    const [fadeIn, setFadeIn] = useState(false);

    useEffect(() => {
        setTimeout(() => setFadeIn(true), 100); // sayfa ilk yüklendiğinde animasyon
    }, []);

    return (
        <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Tedavilerimiz 🦷</h1>
            <div className="grid md:grid-cols-3 gap-6">
                {services.map((service, index) => {
                    const [ref, isVisible] = useInView({ threshold: 0.2 });

                    return (
                        <div
                            key={index}
                            ref={ref}
                            className={`bg-white rounded-xl shadow-lg p-6 transition-all duration-700 ease-out
                                ${fadeIn && isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}
                            style={{ transitionDelay: `${index * 100}ms` }} // stagger efekti
                        >
                            <div className="text-4xl mb-4">{service.icon}</div>
                            <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <ul className="text-sm text-gray-500 space-y-1">
                                {service.items.map((item, itemIndex) => (
                                    <li key={itemIndex}>• {item}</li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TreatmentsPage;
