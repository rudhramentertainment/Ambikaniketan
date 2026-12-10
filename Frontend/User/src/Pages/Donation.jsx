import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import HelpUs from "../Components/HelpUs";
import PageHero from "../Components/ui/PageHero";

const Donation = () => {
    const { t } = useTranslation();
    return (
        <>
            <Header />
            <main>
                <PageHero compact eyebrow={t("ui.donateEyebrow")} title={t("helpUs.heading")} subtitle={t("helpUs.subText")} />
                <HelpUs showHeading={false} />
            </main>
            <Footer />
        </>
    );
};

export default Donation;
