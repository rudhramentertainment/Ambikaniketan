import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Home, HeartHandshake, HandCoins, ShieldCheck, ArrowRight } from "lucide-react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import PageHero from "../Components/ui/PageHero";

const SiteMap = () => {
  const { t } = useTranslation();
  const s = (k) => t(`policyPages.siteMap.${k}`);

  const linkCategories = [
    {
      title: s("categories.mainPages"),
      Icon: Home,
      links: [
        { name: t("header.home"), path: "/" },
        { name: t("header.aboutUs"), path: "/about" },
        { name: t("header.gallery"), path: "/gallery" },
        { name: t("header.contactUs"), path: "/contact" },
        { name: t("ui.liveDarshan"), path: "/live" },
      ],
    },
    {
      title: s("categories.seva"),
      Icon: HeartHandshake,
      links: [
        { name: t("header.sevaItems.oldAgeHome"), path: "/oldagehome" },
        { name: t("header.sevaItems.eyeHospital"), path: "/eyehospital" },
        { name: t("header.sevaItems.physiotherapy"), path: "/physiotherapy" },
        { name: t("header.sevaItems.gaushala"), path: "/gaushala" },
        { name: t("header.sevaItems.school"), path: "/school" },
        { name: t("header.sevaItems.nursingSchool"), path: "/nursinghospital" },
      ],
    },
    {
      title: s("categories.donations"),
      Icon: HandCoins,
      links: [
        { name: t("footer.donations"), path: "/donation" },
        { name: t("footer.donateOldAge"), path: "/oldagehomedonation" },
        { name: t("footer.donateEye"), path: "/eyehospitaldonation" },
        { name: t("footer.donatePhysio"), path: "/physiotherapydonation" },
        { name: t("footer.donateGaushala"), path: "/gaushaladonation" },
        { name: t("footer.donateSchool"), path: "/schooldonation" },
        { name: t("footer.donateNursing"), path: "/nursinghospitaldonation" },
      ],
    },
    {
      title: s("categories.policies"),
      Icon: ShieldCheck,
      links: [
        { name: t("footer.terms"), path: "/terms" },
        { name: t("footer.privacy"), path: "/privacy" },
        { name: t("footer.donationPolicy"), path: "/donation-policy" },
        { name: t("footer.nonDiscrimination"), path: "/non-discrimination-policy" },
        { name: t("footer.siteMap"), path: "/sitemap" },
      ],
    },
  ];

  return (
    <>
      <Header />
      <main>
        <PageHero compact eyebrow={t("ui.footer.information")} title={s("title")} subtitle={s("subtitle")} />
        <div className="bg-canvas py-12 md:py-16">
          <div className="container-site">
            <p className="lead max-w-3xl">{s("intro")}</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {linkCategories.map(({ title, Icon, links }) => (
                <nav key={title} aria-label={title} className="card p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush text-brand-dark">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h2 className="text-base font-extrabold">{title}</h2>
                  </div>
                  <ul className="mt-4 space-y-1">
                    {links.map((l) => (
                      <li key={l.path}>
                        <Link to={l.path} className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-[15px] text-body hover:bg-canvas hover:text-ink">
                          {l.name}
                          <ArrowRight size={15} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
            <p className="mt-10 text-center text-muted">
              {s("contactHelpPrefix")}{" "}
              <Link to="/contact" className="font-semibold text-brand-dark underline">{s("contactHelpLink")}</Link> {s("contactHelpSuffix")}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default SiteMap;
