import React from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useTranslation } from "react-i18next";

const NotFound = () => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col min-h-screen">
            {/* <Header /> */}
            <main
                className="flex-grow flex items-center justify-center relative py-12 px-4 md:py-20"
                style={{
                    backgroundColor: "#8D2032",
                    // backgroundImage: "url('/donationtexture.png')",
                    backgroundRepeat: "repeat",
                    backgroundSize: "auto",
                }}
            >
                <div className="absolute inset-0 bg-[#8D2032]/40"></div>

                <div className="relative z-10 max-w-2xl w-full text-center p-8 md:p-14 rounded-3xl flex flex-col items-center">

                    {/* 404 Badge - Centered Above Image */}
                    <div className="bg-red-600 text-white text-xl md:text-2xl font-bold py-2 px-6 rounded-full shadow-2xl mb-6 z-20">
                        {t("notFound.badge")}
                    </div>

                    <div className="relative mb-10 w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
                        {/* Glow Effect behind image */}
                        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full scale-75"></div>

                        <img
                            src="/amba mata face.png"
                            alt="Ambimata"
                            className="relative w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] animate-pulse shadow-white"
                        />
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-md">
                        {t("notFound.title")}
                    </h1>

                    <h2 className="text-xl md:text-2xl font-semibold text-yellow-400 mb-6 drop-shadow-sm">
                        {t("notFound.subtitle")}
                    </h2>

                    <p className="text-white/90 text-lg mb-10 leading-relaxed md:max-w-md mx-auto">
                        {t("notFound.desc")}
                    </p>

                    <Link
                        to="/"
                        className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-[#8D2032] transition-all duration-300 bg-white rounded-full hover:bg-yellow-400 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 shadow-2xl"
                    >
                        <span className="mr-2">{t("notFound.backBtn")}</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 transform group-hover:translate-x-1 transition-transform"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l7-7-7-7" />
                        </svg>
                    </Link>

                    <div className="mt-12 opacity-80 filter brightness-200">
                        <img src="/decoration.png" alt="decoration" className="h-6 md:h-8" />
                    </div>
                </div>
            </main>
            {/* <Footer /> */}
        </div>
    );
};

export default NotFound;
