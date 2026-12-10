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

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lang-modal-title"
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        >
            <div className="absolute inset-0 bg-ink/60" />

            <div className="relative w-full max-w-sm max-h-[calc(100svh-2rem)] overflow-y-auto panel flex flex-col">
                <div className="aspect-[3/2] w-full overflow-hidden bg-paper-3">
                    <img
                        src="/templeimg.png"
                        alt="Temple Background"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <img src="/Ambikaniketanlogo.png" alt="Logo" className="h-12 w-12 shrink-0" />
                        <div className="min-w-0">
                            <h2 id="lang-modal-title" className="text-2xl font-extrabold text-ink">
                                {t("langModal.title") || "Select Language"}
                            </h2>
                            <p className="text-sm text-ink-2">
                                {t("langModal.subtitle") || "Choose Your Language"}
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-2 mb-6">
                        {[
                            { id: 'en', label: 'English', icon: 'A' },
                            { id: 'hi', label: 'हिन्दी', icon: 'अ' },
                            { id: 'gu', label: 'ગુજરાતી', icon: 'અ' }
                        ].map((lang) => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => handleSelect(lang.id)}
                                aria-pressed={selectedLang === lang.id}
                                className={`w-full min-h-12 px-3 rounded-xl border flex items-center gap-3 text-left ${selectedLang === lang.id
                                        ? 'border-accent bg-orange-50 text-ink ring-1 ring-accent'
                                        : 'border-rule text-ink hover:border-orange-300'
                                    }`}
                            >
                                <span aria-hidden="true" className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${selectedLang === lang.id ? 'bg-accent text-white' : 'bg-paper-3 text-ink'
                                    }`}>
                                    {lang.icon}
                                </span>
                                <span className="text-base font-bold">{lang.label}</span>
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleContinue}
                        className="w-full min-h-12 btn-primary font-bold text-lg active:translate-y-px"
                    >
                        {t("langModal.continueBtn") || "Language Selected Checkout"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LanguageSelectorModal;
