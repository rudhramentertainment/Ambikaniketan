import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSelectorModal = () => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState('en');

    useEffect(() => {
        const hasSelected = localStorage.getItem('languageSelected');
        if (!hasSelected) {
            // Small timeout for visual appeal
            const timer = setTimeout(() => setIsOpen(true), 100);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleSelect = (lang) => {
        setSelectedLang(lang);
        i18n.changeLanguage(lang);
    };

    const handleContinue = () => {
        localStorage.setItem('languageSelected', 'true');
        setIsOpen(false);
    };

    if (!isOpen) return null;

    const langs = [
        { id: 'en', label: 'English', icon: 'A' },
        { id: 'hi', label: 'हिन्दी', icon: 'अ' },
        { id: 'gu', label: 'ગુજરાતી', icon: 'અ' },
    ];

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-ink/70" />
            <div role="dialog" aria-modal="true" aria-labelledby="lang-title" className="animate-fade-up relative w-full max-w-sm overflow-hidden rounded-[24px] bg-white text-center shadow-2xl">
                <div className="relative h-28 bg-ink">
                    <img src="/templeimg.png" alt="" className="h-full w-full object-cover opacity-50" />
                    <img src="/Ambikaniketanlogo.png" alt="Shri Ambika Niketan Trust" className="absolute -bottom-8 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-white object-contain p-1 shadow-lg" />
                </div>
                <div className="px-6 pt-12 pb-6 sm:px-8">
                    <h2 id="lang-title" className="text-xl font-extrabold tracking-tight">{t("langModal.title")}</h2>
                    <p className="mt-1 text-sm text-muted">{t("langModal.subtitle")}</p>
                    <div role="radiogroup" aria-labelledby="lang-title" className="mt-6 space-y-2 text-left">
                        {langs.map((lang) => {
                            const active = selectedLang === lang.id;
                            return (
                                <button
                                    key={lang.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={active}
                                    onClick={() => handleSelect(lang.id)}
                                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${active ? 'border-ink bg-ink text-white' : 'border-line bg-white text-ink hover:border-ink'}`}
                                >
                                    <span className={`grid h-9 w-9 place-items-center rounded-xl text-sm font-bold ${active ? 'bg-white/15' : 'bg-canvas'}`}>{lang.icon}</span>
                                    <span className="text-base font-bold">{lang.label}</span>
                                    <span className={`ml-auto grid h-5 w-5 place-items-center rounded-full border-2 ${active ? 'border-brand bg-brand' : 'border-line'}`} aria-hidden="true">
                                        {active && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <button type="button" onClick={handleContinue} className="btn btn-primary btn-lg mt-6 w-full">
                        {t("langModal.continueBtn")}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LanguageSelectorModal;
