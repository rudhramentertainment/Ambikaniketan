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
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 text-center">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* Modal Container */}
            <div
                className="relative rounded-[32px] overflow-hidden max-w-sm w-full shadow-2xl transform transition-all animate-bounceIn min-h-[480px] flex flex-col border border-[#8D2032]/10 bg-[#ffdae0]"
            >
                {/* Background Photo with special overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/templeimg.png"
                        alt="Temple Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                    {/* Subtle gradient to keep #ffdae0 as the primary feel */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#ffdae0]/60 via-transparent to-[#ffdae0]/60" />
                </div>

                {/* Content Layer */}
                <div className="relative z-10 p-6 sm:p-8 flex-1 flex flex-col justify-center">
                    {/* Logo Section */}
                    <div className="flex justify-center mb-5">
                        <div className="bg-white p-3 rounded-full shadow-lg border border-[#8D2032]/10 transition-transform hover:scale-105 duration-300">
                            <img src="/Ambikaniketanlogo.png" alt="Logo" className="h-12 w-auto sm:h-14" />
                        </div>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-[#8D2032] mb-1 tracking-tight">
                        {t("langModal.title") || "Select Language"}
                    </h2>
                    <p className="text-[#8D2032]/70 mb-6 text-xs sm:text-sm font-bold uppercase tracking-widest">
                        {t("langModal.subtitle") || "Choose Your Language"}
                    </p>

                    {/* Language Selection Grid */}
                    <div className="space-y-2 mb-6 text-left">
                        {[
                            { id: 'en', label: 'English', icon: 'A' },
                            { id: 'hi', label: 'हिन्दी', icon: 'अ' },
                            { id: 'gu', label: 'ગુજરાતી', icon: 'અ' }
                        ].map((lang) => (
                            <button
                                key={lang.id}
                                onClick={() => handleSelect(lang.id)}
                                className={`w-full px-5 py-3 rounded-[18px] border-2 transition-all duration-200 flex items-center gap-3 shadow-sm ${selectedLang === lang.id
                                        ? 'border-[#8D2032] bg-[#8D2032] text-white scale-[1.02]'
                                        : 'border-[#8D2032]/10 bg-white/60 text-[#8D2032] hover:bg-white/80'
                                    }`}
                            >
                                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${selectedLang === lang.id ? 'bg-white text-[#8D2032]' : 'bg-[#ffdae0] text-[#8D2032]'
                                    }`}>
                                    {lang.icon}
                                </span>
                                <span className="text-base font-black">{lang.label}</span>
                                {selectedLang === lang.id && (
                                    <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Action Button */}
                    <button
                        onClick={handleContinue}
                        className="w-full bg-[#8D2032] text-white py-3.5 rounded-2xl font-black text-base sm:text-lg hover:bg-[#7a1a29] transition-all shadow-xl active:scale-[0.98] uppercase tracking-tight"
                    >
                        {t("langModal.continueBtn") || "Language Selected Checkout"}
                    </button>
                </div>

                <style>{`
                    @keyframes bounceIn {
                        0% { transform: scale(0.95); opacity: 0; }
                        60% { transform: scale(1.02); opacity: 1; }
                        100% { transform: scale(1); opacity: 1; }
                    }
                    .animate-bounceIn {
                        animation: bounceIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                    }
                `}</style>
            </div>
        </div>
    );
};

export default LanguageSelectorModal;
