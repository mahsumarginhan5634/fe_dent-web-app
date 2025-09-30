import React, { useState, useEffect } from 'react';
import {useNavigate} from "react-router-dom";
import {Paths} from "../route/paths.js";

const CreateAppointmentPage = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [showExistingPatientResult, setShowExistingPatientResult] = useState(false);
    const [showPartialPayment, setShowPartialPayment] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        patientName: '',
        patientPhone: '',
        patientEmail: '',
        patientBirthDate: '',
        patientAddress: '',
        treatmentCategory: '',
        treatmentType: '',
        treatmentNotes: '',
        paymentPlan: 'full',
        partialAmount: '',
        existingPatientSearch: ''
    });

    // Treatment data
    const treatments = {
        muayene: [
            { name: 'Genel Muayene', price: 150, duration: '30 dk' },
            { name: 'Kontrol Muayenesi', price: 100, duration: '20 dk' },
            { name: 'Panoramik Röntgen', price: 200, duration: '15 dk' }
        ],
        tedavi: [
            { name: 'Kompozit Dolgu', price: 300, duration: '45 dk' },
            { name: 'Amalgam Dolgu', price: 250, duration: '40 dk' },
            { name: 'Kanal Tedavisi', price: 800, duration: '90 dk' },
            { name: 'Diş Taşı Temizliği', price: 200, duration: '30 dk' }
        ],
        cerrahi: [
            { name: 'Diş Çekimi', price: 200, duration: '30 dk' },
            { name: 'Gömülü Diş Çekimi', price: 500, duration: '60 dk' },
            { name: 'Küçük Cerrahi', price: 400, duration: '45 dk' }
        ],
        protez: [
            { name: 'Tam Protez', price: 2000, duration: '60 dk' },
            { name: 'Parsiyel Protez', price: 1500, duration: '45 dk' },
            { name: 'İmplant', price: 3000, duration: '90 dk' }
        ],
        ortodonti: [
            { name: 'Braket Takımı', price: 1200, duration: '60 dk' },
            { name: 'Kontrol & Ayar', price: 150, duration: '30 dk' },
            { name: 'Şeffaf Plak', price: 2500, duration: '45 dk' }
        ]
    };

    // Doctors data
    const doctors = [
        {
            id: 1,
            name: 'Dr. Mehmet Özkan',
            specialty: 'Genel Diş Hekimi',
            experience: '12 yıl',
            rating: 4.8,
            image: '👨‍⚕️',
            specialties: ['muayene', 'tedavi', 'cerrahi'],
            workingDays: [1, 2, 3, 4, 5], // Monday to Friday
            workingHours: ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30']
        },
        {
            id: 2,
            name: 'Dr. Ayşe Demir',
            specialty: 'Ortodonti Uzmanı',
            experience: '8 yıl',
            rating: 4.9,
            image: '👩‍⚕️',
            specialties: ['ortodonti', 'muayene'],
            workingDays: [1, 2, 3, 4, 5],
            workingHours: ['10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00']
        },
        {
            id: 3,
            name: 'Dr. Can Yılmaz',
            specialty: 'Ağız Cerrahisi Uzmanı',
            experience: '15 yıl',
            rating: 4.7,
            image: '👨‍⚕️',
            specialties: ['cerrahi', 'protez', 'muayene'],
            workingDays: [1, 2, 3, 4, 6], // Monday to Thursday + Saturday
            workingHours: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30']
        },
        {
            id: 4,
            name: 'Dr. Zeynep Kaya',
            specialty: 'Protez Uzmanı',
            experience: '10 yıl',
            rating: 4.6,
            image: '👩‍⚕️',
            specialties: ['protez', 'tedavi', 'muayene'],
            workingDays: [2, 3, 4, 5, 6], // Tuesday to Saturday
            workingHours: ['09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00']
        }
    ];

    const monthNames = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
        'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const getCurrentTreatment = () => {
        if (formData.treatmentCategory && formData.treatmentType !== '' && treatments[formData.treatmentCategory]) {
            return treatments[formData.treatmentCategory][parseInt(formData.treatmentType)];
        }
        return null;
    };

    const getAvailableDoctors = () => {
        if (!formData.treatmentCategory) return doctors;
        return doctors.filter(doctor => doctor.specialties.includes(formData.treatmentCategory));
    };

    const getAvailableTimeSlots = () => {
        if (!selectedDoctor || !selectedDate) return [];

        const dayOfWeek = selectedDate.getDay();
        const adjustedDay = dayOfWeek === 0 ? 7 : dayOfWeek; // Convert Sunday from 0 to 7

        if (!selectedDoctor.workingDays.includes(adjustedDay)) return [];

        return selectedDoctor.workingHours;
    };

    const validateCurrentStep = () => {
        switch (currentStep) {
            case 1:
                if (!formData.patientName || !formData.patientPhone) {
                    alert('Lütfen hasta adı ve telefon numarasını girin.');
                    return false;
                }
                break;
            case 2:
                if (!formData.treatmentCategory || !formData.treatmentType) {
                    alert('Lütfen tedavi kategorisi ve türünü seçin.');
                    return false;
                }
                break;
            case 3:
                if (!selectedDoctor) {
                    alert('Lütfen bir doktor seçin.');
                    return false;
                }
                break;
            case 4:
                if (!selectedDate || !selectedTime) {
                    alert('Lütfen tarih ve saat seçin.');
                    return false;
                }
                break;
        }
        return true;
    };

    const nextStep = () => {
        if (validateCurrentStep()) {
            if (currentStep < 5) {
                setCurrentStep(currentStep + 1);
                // Reset selections when moving to date/time step
                if (currentStep === 3) {
                    setSelectedDate(null);
                    setSelectedTime(null);
                }
            }
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const searchExistingPatient = () => {
        if (formData.existingPatientSearch.trim()) {
            setShowExistingPatientResult(true);
        }
    };

    const selectExistingPatient = () => {
        setFormData(prev => ({
            ...prev,
            patientName: 'Ahmet Yılmaz',
            patientPhone: '0532 123 4567',
            patientEmail: 'ahmet@email.com'
        }));
        setShowExistingPatientResult(false);
    };

    const selectDoctor = (doctor) => {
        setSelectedDoctor(doctor);
        setSelectedDate(null);
        setSelectedTime(null);
    };

    const generateCalendarDays = () => {
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - (firstDay.getDay() + 6) % 7);

        const days = [];
        for (let i = 0; i < 42; i++) {
            const date = new Date(startDate);
            date.setDate(startDate.getDate() + i);
            days.push(date);
        }
        return days;
    };

    const selectDate = (date) => {
        if (date.getMonth() === currentMonth && date >= new Date()) {
            const dayOfWeek = date.getDay();
            const adjustedDay = dayOfWeek === 0 ? 7 : dayOfWeek;

            if (selectedDoctor && selectedDoctor.workingDays.includes(adjustedDay)) {
                setSelectedDate(date);
                setSelectedTime(null);
            }
        }
    };

    const selectTime = (time) => {
        setSelectedTime(time);
    };

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const handlePaymentPlanChange = (value) => {
        setFormData(prev => ({ ...prev, paymentPlan: value }));
        setShowPartialPayment(value === 'partial');
    };

    const createAppointment = () => {
        if (validateCurrentStep()) {
            alert('Randevu başarıyla oluşturuldu! Hasta bilgilendirilecek.');
            goBack();
        }
    };

    const StepIndicator = ({ step, isActive, isCompleted }) => (
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
            isCompleted ? 'bg-green-500 text-white' :
                isActive ? 'bg-blue-600 text-white' :
                    'bg-gray-200 text-gray-500'
        }`}>
            {step}
        </div>
    );

    const DoctorCard = ({ doctor }) => {
        const isSelected = selectedDoctor && selectedDoctor.id === doctor.id;
        const isAvailable = getAvailableDoctors().some(d => d.id === doctor.id);

        return (
            <div
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                    !isAvailable ? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-200' :
                        isSelected ? 'border-blue-500 bg-blue-50 shadow-lg' :
                            'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                }`}
                onClick={() => isAvailable && selectDoctor(doctor)}
            >
                <div className="flex items-center space-x-4">
                    <div className="text-4xl">{doctor.image}</div>
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-800">{doctor.name}</h3>
                        <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span>📅 {doctor.experience} deneyim</span>
                            <span>⭐ {doctor.rating}/5.0</span>
                        </div>
                        {!isAvailable && (
                            <p className="text-red-500 text-sm mt-2">Bu tedavi için uygun değil</p>
                        )}
                    </div>
                    {isSelected && (
                        <div className="text-blue-500 text-xl">✓</div>
                    )}
                </div>
            </div>
        );
    };

    const CalendarDay = ({ date }) => {
        const isCurrentMonth = date.getMonth() === currentMonth;
        const isPast = date < new Date();
        const dayOfWeek = date.getDay();
        const adjustedDay = dayOfWeek === 0 ? 7 : dayOfWeek;
        const isDoctorAvailable = selectedDoctor && selectedDoctor.workingDays.includes(adjustedDay);
        const isDisabled = !isCurrentMonth || isPast || !isDoctorAvailable;
        const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();

        return (
            <div
                className={`text-center p-2 cursor-pointer rounded-lg transition-all duration-200 ${
                    isDisabled ? 'text-gray-300 cursor-not-allowed opacity-30' :
                        isSelected ? 'bg-blue-600 text-white' :
                            'hover:bg-blue-50'
                }`}
                onClick={() => !isDisabled && selectDate(date)}
            >
                {date.getDate()}
            </div>
        );
    };

    const TimeSlot = ({ time }) => {
        const isSelected = selectedTime === time;

        return (
            <div
                className={`bg-white border border-gray-300 rounded-lg p-3 text-center cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-0.5 hover:shadow-lg ${
                    isSelected ? 'bg-blue-600 text-white' : 'hover:bg-blue-50'
                }`}
                onClick={() => selectTime(time)}
            >
                {time}
            </div>
        );
    };

    const currentTreatment = getCurrentTreatment();
    const availableTimeSlots = getAvailableTimeSlots();

    return (
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">🦷 Yeni Randevu Oluştur</h1>
                            <p className="text-gray-600 mt-2">Hasta bilgileri ve randevu detayları</p>
                        </div>
                        <button
                            onClick={() => navigate(Paths.APPOINTMENTS_PANEL_PAGE)}
                            className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors"
                        >
                            ← Geri Dön
                        </button>
                    </div>
                </div>
                {/* Progress Steps */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <StepIndicator step={1} isActive={currentStep === 1} isCompleted={currentStep > 1} />
                            <span className={`ml-4 font-medium ${currentStep >= 1 ? 'text-gray-700' : 'text-gray-500'}`}>
                                Hasta Bilgileri
                            </span>
                        </div>
                        <div className="flex-1 h-1 bg-gray-200 mx-4"></div>
                        <div className="flex items-center">
                            <StepIndicator step={2} isActive={currentStep === 2} isCompleted={currentStep > 2} />
                            <span className={`ml-4 font-medium ${currentStep >= 2 ? 'text-gray-700' : 'text-gray-500'}`}>
                Tedavi Seçimi
              </span>
                        </div>
                        <div className="flex-1 h-1 bg-gray-200 mx-4"></div>
                        <div className="flex items-center">
                            <StepIndicator step={3} isActive={currentStep === 3} isCompleted={currentStep > 3} />
                            <span className={`ml-4 font-medium ${currentStep >= 3 ? 'text-gray-700' : 'text-gray-500'}`}>
                Doktor Seçimi
              </span>
                        </div>
                        <div className="flex-1 h-1 bg-gray-200 mx-4"></div>
                        <div className="flex items-center">
                            <StepIndicator step={4} isActive={currentStep === 4} isCompleted={currentStep > 4} />
                            <span className={`ml-4 font-medium ${currentStep >= 4 ? 'text-gray-700' : 'text-gray-500'}`}>
                Tarih & Saat
              </span>
                        </div>
                        <div className="flex-1 h-1 bg-gray-200 mx-4"></div>
                        <div className="flex items-center">
                            <StepIndicator step={5} isActive={currentStep === 5} isCompleted={false} />
                            <span className={`ml-4 font-medium ${currentStep >= 5 ? 'text-gray-700' : 'text-gray-500'}`}>
                Ödeme & Onay
              </span>
                        </div>
                    </div>
                </div>

                {/* Existing Patient Search */}
                <div className="mb-8 p-4 bg-gray-400 text-[white] rounded-lg">
                    <h3 className="text-lg font-medium text-[white] mb-3">🔍 Mevcut Hasta Ara</h3>
                    <div className="flex gap-4">
                        <input
                            type="text"
                            value={formData.existingPatientSearch}
                            onChange={(e) => handleInputChange('existingPatientSearch', e.target.value)}
                            className="flex-1 px-4 py-2 border border-blue-200 rounded-lg focus:outline-none focus:border-blue-500"
                            placeholder="Telefon numarası ile ara..."
                        />
                        <button
                            type="button"
                            onClick={searchExistingPatient}
                            className="cursor-pointer bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Ara
                        </button>
                    </div>
                    {showExistingPatientResult && (
                        <div className="mt-4">
                            <div className="bg-white p-4 rounded-lg border border-blue-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Ahmet Yılmaz</h4>
                                        <p className="text-gray-600 text-sm">Tel: 0532 123 4567 | Son Randevu: 16 Aralık 2024</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={selectExistingPatient}
                                        className="cursor-pointer bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
                                    >
                                        Seç
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Form Container */}
                <div className="bg-white rounded-xl shadow-lg p-8">
                    {/* Step 1: Patient Information */}
                    {currentStep === 1 && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">👤 Hasta Bilgileri</h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Ad Soyad *</label>
                                    <input
                                        type="text"
                                        value={formData.patientName}
                                        onChange={(e) => handleInputChange('patientName', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="Hasta adı ve soyadı"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Telefon Numarası *</label>
                                    <input
                                        type="tel"
                                        value={formData.patientPhone}
                                        onChange={(e) => handleInputChange('patientPhone', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="0532 123 4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
                                    <input
                                        type="email"
                                        value={formData.patientEmail}
                                        onChange={(e) => handleInputChange('patientEmail', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="ornek@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Doğum Tarihi</label>
                                    <input
                                        type="date"
                                        value={formData.patientBirthDate}
                                        onChange={(e) => handleInputChange('patientBirthDate', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Adres</label>
                                    <textarea
                                        value={formData.patientAddress}
                                        onChange={(e) => handleInputChange('patientAddress', e.target.value)}
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="Hasta adresi"
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end mt-8">
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="cursor-pointer bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Devam Et →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Treatment Selection */}
                    {currentStep === 2 && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">🦷 Tedavi Seçimi</h2>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Tedavi Kategorisi *</label>
                                    <select
                                        value={formData.treatmentCategory}
                                        onChange={(e) => {
                                            handleInputChange('treatmentCategory', e.target.value);
                                            handleInputChange('treatmentType', '');
                                            setSelectedDoctor(null); // Reset doctor selection when treatment changes
                                        }}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="">Kategori seçin</option>
                                        <option value="muayene">Muayene & Kontrol</option>
                                        <option value="tedavi">Tedavi İşlemleri</option>
                                        <option value="cerrahi">Cerrahi İşlemler</option>
                                        <option value="protez">Protez & İmplant</option>
                                        <option value="ortodonti">Ortodonti</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Tedavi Türü *</label>
                                    <select
                                        value={formData.treatmentType}
                                        onChange={(e) => handleInputChange('treatmentType', e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    >
                                        <option value="">
                                            {formData.treatmentCategory ? 'Tedavi türü seçin' : 'Önce kategori seçin'}
                                        </option>
                                        {formData.treatmentCategory && treatments[formData.treatmentCategory] &&
                                            treatments[formData.treatmentCategory].map((treatment, index) => (
                                                <option key={index} value={index}>{treatment.name}</option>
                                            ))
                                        }
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Tahmini Süre</label>
                                    <input
                                        type="text"
                                        value={currentTreatment ? currentTreatment.duration : ''}
                                        readOnly
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                                        placeholder="Otomatik hesaplanacak"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Tahmini Ücret</label>
                                    <input
                                        type="text"
                                        value={currentTreatment ? `₺${currentTreatment.price}` : '₺0'}
                                        readOnly
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Şikayet & Notlar</label>
                                    <textarea
                                        value={formData.treatmentNotes}
                                        onChange={(e) => handleInputChange('treatmentNotes', e.target.value)}
                                        rows="4"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        placeholder="Hastanın şikayetleri ve ek notlar..."
                                    />
                                </div>
                            </div>

                            <div className="flex justify-between mt-8">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
                                >
                                    ← Geri
                                </button>
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="cursor-pointer bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Devam Et →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Doctor Selection */}
                    {currentStep === 3 && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">👨‍⚕️ Doktor Seçimi</h2>

                            {formData.treatmentCategory && (
                                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                                    <p className="text-blue-800">
                                        <strong>{currentTreatment?.name}</strong> tedavisi için uygun doktorlar gösteriliyor.
                                    </p>
                                </div>
                            )}

                            <div className="grid md:grid-cols-2 gap-6">
                                {doctors.map(doctor => (
                                    <DoctorCard key={doctor.id} doctor={doctor} />
                                ))}
                            </div>

                            {selectedDoctor && (
                                <div className="mt-8 p-6 bg-green-50 rounded-lg">
                                    <h3 className="text-lg font-semibold text-green-800 mb-3">
                                        ✅ Seçilen Doktor: {selectedDoctor.name}
                                    </h3>
                                    <div className="grid md:grid-cols-2 gap-4 text-sm text-green-700">
                                        <div>
                                            <strong>Uzmanlık:</strong> {selectedDoctor.specialty}
                                        </div>
                                        <div>
                                            <strong>Deneyim:</strong> {selectedDoctor.experience}
                                        </div>
                                        <div>
                                            <strong>Değerlendirme:</strong> ⭐ {selectedDoctor.rating}/5.0
                                        </div>
                                        <div>
                                            <strong>Çalışma Günleri:</strong>
                                            {selectedDoctor.workingDays.includes(6) || selectedDoctor.workingDays.includes(7)
                                                ? ' Hafta içi + Hafta sonu'
                                                : ' Hafta içi'}
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-between mt-8">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
                                >
                                    ← Geri
                                </button>
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="cursor-pointer bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Devam Et →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Date & Time Selection */}
                    {currentStep === 4 && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">📅 Tarih & Saat Seçimi</h2>

                            {selectedDoctor && (
                                <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                                    <p className="text-blue-800">
                                        <strong>{selectedDoctor.name}</strong> için uygun tarih ve saatler gösteriliyor.
                                    </p>
                                </div>
                            )}

                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Calendar */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-800 mb-4">Tarih Seçin</h3>
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <div className="flex items-center justify-between mb-4">
                                            <button
                                                type="button"
                                                onClick={prevMonth}
                                                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                                            >
                                                ←
                                            </button>
                                            <h4 className="text-lg font-semibold">
                                                {monthNames[currentMonth]} {currentYear}
                                            </h4>
                                            <button
                                                type="button"
                                                onClick={nextMonth}
                                                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                                            >
                                                →
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-7 gap-1 mb-2">
                                            {['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'].map(day => (
                                                <div key={day} className="text-center text-sm font-medium text-gray-500 p-2">
                                                    {day}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-7 gap-1">
                                            {generateCalendarDays().map((date, index) => (
                                                <CalendarDay key={index} date={date} />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Time Slots */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-800 mb-4">Saat Seçin</h3>
                                    <div className="grid grid-cols-3 gap-3">
                                        {selectedDate && availableTimeSlots.length > 0 ? (
                                            availableTimeSlots.map(time => (
                                                <TimeSlot key={time} time={time} />
                                            ))
                                        ) : selectedDate && availableTimeSlots.length === 0 ? (
                                            <div className="text-center text-red-500 col-span-3 py-8">
                                                Seçilen tarihte doktor müsait değil
                                            </div>
                                        ) : (
                                            <div className="text-center text-gray-500 col-span-3 py-8">
                                                Önce tarih seçin
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between mt-8">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
                                >
                                    ← Geri
                                </button>
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="cursor-pointer bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                >
                                    Devam Et →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Step 5: Payment & Confirmation */}
                    {currentStep === 5 && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-6">💳 Ödeme Planı & Onay</h2>

                            <div className="grid lg:grid-cols-2 gap-8">
                                {/* Payment Plan */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-800 mb-4">Ödeme Planı</h3>
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex justify-between items-center mb-4">
                                            <span className="text-gray-700">Tedavi Ücreti:</span>
                                            <span className="text-xl font-semibold text-gray-800">
                        {currentTreatment ? `₺${currentTreatment.price}` : '₺0'}
                      </span>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="paymentPlan"
                                                        value="full"
                                                        checked={formData.paymentPlan === 'full'}
                                                        onChange={(e) => handlePaymentPlanChange(e.target.value)}
                                                        className="mr-3"
                                                    />
                                                    <span className="text-gray-700">Tam Ödeme</span>
                                                </label>
                                            </div>
                                            <div>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="paymentPlan"
                                                        value="partial"
                                                        checked={formData.paymentPlan === 'partial'}
                                                        onChange={(e) => handlePaymentPlanChange(e.target.value)}
                                                        className="mr-3"
                                                    />
                                                    <span className="text-gray-700">Kısmi Ödeme</span>
                                                </label>
                                                {showPartialPayment && (
                                                    <div className="mt-3 ml-6">
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                                            Peşin Ödenecek Tutar
                                                        </label>
                                                        <input
                                                            type="number"
                                                            value={formData.partialAmount}
                                                            onChange={(e) => handleInputChange('partialAmount', e.target.value)}
                                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                                            placeholder="₺200"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <label className="flex items-center">
                                                    <input
                                                        type="radio"
                                                        name="paymentPlan"
                                                        value="installment"
                                                        checked={formData.paymentPlan === 'installment'}
                                                        onChange={(e) => handlePaymentPlanChange(e.target.value)}
                                                        className="mr-3"
                                                    />
                                                    <span className="text-gray-700">Taksitli Ödeme</span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Appointment Summary */}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-800 mb-4">Randevu Özeti</h3>
                                    <div className="bg-blue-50 rounded-lg p-6">
                                        <div className="space-y-3">
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Hasta:</span>
                                                <span className="font-medium">{formData.patientName || '-'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Telefon:</span>
                                                <span className="font-medium">{formData.patientPhone || '-'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Doktor:</span>
                                                <span className="font-medium">{selectedDoctor ? selectedDoctor.name : '-'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Tedavi:</span>
                                                <span className="font-medium">{currentTreatment ? currentTreatment.name : '-'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Tarih:</span>
                                                <span className="font-medium">
                          {selectedDate ? selectedDate.toLocaleDateString('tr-TR') : '-'}
                        </span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Saat:</span>
                                                <span className="font-medium">{selectedTime || '-'}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Süre:</span>
                                                <span className="font-medium">{currentTreatment ? currentTreatment.duration : '-'}</span>
                                            </div>
                                            <hr className="border-blue-200" />
                                            <div className="flex justify-between text-lg">
                                                <span className="text-gray-800 font-semibold">Toplam:</span>
                                                <span className="font-bold text-blue-600">
                          {currentTreatment ? `₺${currentTreatment.price}` : '₺0'}
                        </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between mt-8">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="cursor-pointer bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors font-medium"
                                >
                                    ← Geri
                                </button>
                                <button
                                    type="button"
                                    onClick={createAppointment}
                                    className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium"
                                >
                                    ✅ Randevu Oluştur
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreateAppointmentPage;