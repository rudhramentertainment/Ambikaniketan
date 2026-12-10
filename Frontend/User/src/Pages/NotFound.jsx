import React from "react";
import { Link } from "react-router-dom";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useTranslation } from "react-i18next";

const NotFound = () => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col min-h-svh">
            {/* <Header /> */}
            <main className="flex-grow flex items-center bg-paper py-16 md:py-24">
                <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-16">
                    <div className=" grid gap-10 lg:gap-16 lg:grid-cols-12 items-start">
                        <div className="lg:col-span-8 min-w-0">
                            <p className="text-[clamp(5rem,14vw,11rem)] font-extrabold leading-none text-ink tabular-nums">
                                {t("notFound.badge")}
                            </p>
                            <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-ink">
                                {t("notFound.title")}
                            </h1>
                            <h2 className="mt-3 text-2xl text-ink-2">
                                {t("notFound.subtitle")}
                            </h2>
                            <p className="mt-6 text-lg text-ink-2 leading-relaxed max-w-[55ch]">
                                {t("notFound.desc")}
                            </p>
                            <Link
                                to="/"
                                className="mt-10 inline-flex items-center min-h-12 px-8 btn-primary font-bold text-lg active:translate-y-px"
                            >
                                {t("notFound.backBtn")}
                            </Link>
                        </div>
                        <div className="lg:col-span-4 min-w-0 hidden md:flex lg:justify-end">
                            <img
                                src="/amba mata face.png"
                                alt="Ambimata"
                                className="w-48 md:w-64 object-contain"
                            />
                        </div>
                    </div>
                </div>
            </main>
            {/* <Footer /> */}
        </div>
    );
};

export default NotFound;
