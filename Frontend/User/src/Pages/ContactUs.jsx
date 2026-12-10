import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import Contact from "../Components/Contact";
import PageHero from "../Components/ui/PageHero";

const ContactUs = () => {
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <main>
        <PageHero compact eyebrow={t("ui.footer.contact")} title={t("contactPage.title")} subtitle={t("contactPage.desc")} />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default ContactUs;
