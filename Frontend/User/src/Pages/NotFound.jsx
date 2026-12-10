import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const NotFound = () => {
  const { t } = useTranslation();
  return (
    <>
      <Header />
      <main className="bg-canvas">
        <div className="container-site flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
          <img src="/amba mata face.png" alt="" className="h-32 w-32 object-contain md:h-40 md:w-40" />
          <p className="chip mt-6">{t("notFound.badge")}</p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">{t("notFound.title")}</h1>
          <p className="mt-3 text-lg font-semibold text-maroon">{t("notFound.subtitle")}</p>
          <p className="lead mt-4 max-w-md">{t("notFound.desc")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-dark">
              {t("notFound.backBtn")} <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/donation" className="btn btn-outline">{t("ui.donateNow")}</Link>
            <Link to="/sitemap" className="btn btn-outline">{t("footer.siteMap")}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
