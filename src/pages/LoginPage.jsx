import React, { useEffect, useState } from "react";
import { Paths } from "../route/paths.js";
import { useInView } from "../custom-hooks/useInView";
import {useNavigate} from "react-router-dom";

function LoginPage() {
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [fadeInPage, setFadeInPage] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => setFadeInPage(true), 100); // sayfa ilk açıldığında animasyon
    }, []);


    const [refLeft, isVisibleLeft] = useInView({ threshold: 0.2 });
    const [refRight, isVisibleRight] = useInView({ threshold: 0.2 });

    const validate = () => {
        const e = {};
        if (!identifier.trim()) e.identifier = "E-posta veya telefon gereklidir.";
        else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^\+?\d{7,15}$/;
            if (!emailRegex.test(identifier) && !phoneRegex.test(identifier)) {
                e.identifier = "Geçerli bir e-posta veya telefon girin.";
            }
        }

        if (!password) e.password = "Şifre gereklidir.";
        else if (password.length < 6) e.password = "Şifre en az 6 karakter olmalı.";

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const onSubmit = async (ev) => {
        ev.preventDefault();
        if (!validate()) return;
        setLoading(true);
        setErrors({});
        try {
            await new Promise((res) => setTimeout(res, 900));
            localStorage.setItem("token","admin");
            navigate(Paths.APPOINTMENTS_PANEL_PAGE)
        } catch (err) {
            setErrors({ form: "Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl w-full mx-auto px-4 bg-[white] rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div
                    ref={refLeft}
                    className={`p-8 md:p-12 flex flex-col gap-6 items-start justify-center transition-all duration-700 ease-out
                        ${fadeInPage && isVisibleLeft ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[lightblue] flex items-center justify-center text-white text-xl font-bold">
                            D
                        </div>
                        <div>
                            <h1 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
                                DentCare Randevu Sistemi
                            </h1>
                            <p className="text-sm text-slate-500">Güvenli, hızlı ve kolay randevu yönetimi</p>
                        </div>
                    </div>

                    <div className="mt-4 text-slate-700">
                        <h2 className="text-lg font-medium">Diş sağlığınızı önemsiyoruz</h2>
                        <p className="text-sm mt-2 text-slate-500">Kişisel randevularınızı, hekim seçiminizi ve geçmiş ziyaretlerinizi birkaç adımda yönetin.</p>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm text-slate-600">
                        <li>• Hızlı randevu oluşturma</li>
                        <li>• Hatırlatıcı bildirimleri</li>
                        <li>• Güvenli hasta verisi yönetimi</li>
                    </ul>

                    <div className="mt-auto text-xs text-slate-400">© {new Date().getFullYear()} DentCare. Tüm hakları saklıdır.</div>
                </div>

                <div
                    ref={refRight}
                    className={`p-8 md:p-12 flex items-center transition-all duration-700 ease-out
                        ${fadeInPage && isVisibleRight ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
                >
                    <form className="w-full" onSubmit={onSubmit} noValidate>
                        <h3 className="text-2xl font-semibold text-slate-800">Giriş Yap</h3>
                        <p className="text-sm text-slate-500 mt-1">Hesabınızla giriş yapın veya yeni hesap oluşturun.</p>

                        {errors.form && (
                            <div className="mt-4 text-sm text-red-600 bg-red-50 p-3 rounded">{errors.form}</div>
                        )}

                        <label className="block mt-6">
                            <span className="text-sm text-slate-600">E-posta veya Telefon</span>
                            <input
                                type="text"
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                placeholder="ornek@ornek.com veya +905xxxxxxxxx"
                                className={`mt-2 w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300 ${errors.identifier ? 'border-red-300' : 'border-slate-200'}`}
                            />
                            {errors.identifier && <p className="mt-1 text-xs text-red-600">{errors.identifier}</p>}
                        </label>

                        <label className="block mt-4 relative">
                            <span className="text-sm text-slate-600">Şifre</span>
                            <div className="mt-2 flex items-center">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Şifreniz"
                                    className={`w-full rounded-md border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300 ${errors.password ? 'border-red-300' : 'border-slate-200'}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((s) => !s)}
                                    className="ml-3 text-sm px-2 py-1 rounded-md border"
                                >
                                    {showPassword ? "Gizle" : "Göster"}
                                </button>
                            </div>
                            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                        </label>

                        <div className="flex items-center justify-between mt-4">
                            <label className="inline-flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded text-rose-600 focus:ring-2" />
                                <span className="text-slate-600">Beni Hatırla</span>
                            </label>

                            <a href={Paths.FORGOT_PASSWORD_PAGE} className="text-sm text-blue-600 hover:underline">Şifremi Unuttum?</a>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="cursor-pointer mt-6 w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-teal-600 font-medium hover:bg-[gray] disabled:opacity-60"
                        >
                            {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                        </button>

                        <div className="mt-6 text-center text-sm">
                            Hesabın yok mu? <a href={Paths.REGISTER_PAGE} className="text-blue-600 font-medium">Kayıt Ol</a>
                        </div>

                        <div className="mt-6 text-xs text-slate-400">Bu sayfa demo amaçlıdır. Gerçek uygulamada sunucu tarafı doğrulama ve güvenli token yönetimi gereklidir.</div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
