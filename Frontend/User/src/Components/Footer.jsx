import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MapPin, Phone, Mail, ArrowUpRight, ShieldCheck } from "lucide-react";
import { TRUST_INFO } from "../config/trustInfo";
import { SOCIALS } from "./Header";
import SubscribeCard from "./ui/SubscribeCard";

const FootLink = ({ to, children }) => (
  <li>
    <Link to={to} className="inline-block py-2.5 text-base text-white/65 md:py-1 transition-colors hover:text-white">{children}</Link>
  </li>
);

const Footer = () => {
  const { t } = useTranslation();
  const tel = (p) => `tel:${p.replace(/\s/g, "")}`;

  return (
    <>
    <SubscribeCard />
    <footer className="bg-ink text-white" aria-labelledby="footer-title">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_1.3fr_1fr_1.25fr] lg:gap-10">
        {/* Identity */}
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src="/Ambikaniketanlogo.png" alt="" className="h-12 w-12 rounded-full bg-white object-contain p-0.5" />
            <span id="footer-title" className="text-lg leading-tight font-extrabold">Shri Ambika Niketan Trust</span>
          </Link>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/65">{t("footer.tagline")}</p>
          <div className="mt-6 flex gap-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand">
                <Icon size={15} />
              </a>
            ))}
          </div>
          <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
            <dt className="text-white/50">{t("footer.regNumber")}</dt>
            <dd className="font-semibold">{TRUST_INFO.regNumber}</dd>
            <dt className="text-white/50">{t("footer.panNumber")}</dt>
            <dd className="font-semibold">{TRUST_INFO.panNumber}</dd>
            <dt className="text-white/50">{t("footer.charityId")}</dt>
            <dd className="font-semibold">{TRUST_INFO.charityId}</dd>
          </dl>
          <p className="mt-2 text-[0.75rem] text-white/45">{TRUST_INFO.regAct}</p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-lg font-extrabold tracking-tight !text-white md:text-xl">{t("ui.footer.quickLinks")}</h3>
          <div className="mt-5 grid grid-cols-2 gap-x-6">
            <ul>
              <FootLink to="/">{t("header.home")}</FootLink>
              <FootLink to="/about">{t("header.aboutUs")}</FootLink>
              <FootLink to="/gallery">{t("header.gallery")}</FootLink>
              <FootLink to="/live">{t("ui.liveDarshan")}</FootLink>
              <FootLink to="/donation">{t("footer.donations")}</FootLink>
              <FootLink to="/contact">{t("header.contactUs")}</FootLink>
            </ul>
            <ul>
              <FootLink to="/oldagehome">{t("footer.oldAgeHome")}</FootLink>
              <FootLink to="/eyehospital">{t("footer.eyeHospital")}</FootLink>
              <FootLink to="/physiotherapy">{t("footer.physioCenter")}</FootLink>
              <FootLink to="/gaushala">{t("footer.gaushala")}</FootLink>
              <FootLink to="/school">{t("footer.school")}</FootLink>
              <FootLink to="/nursinghospital">{t("footer.nursing")}</FootLink>
            </ul>
          </div>
        </div>

        {/* Information & policies */}
        <div>
          <h3 className="text-lg font-extrabold tracking-tight !text-white md:text-xl">{t("ui.footer.information")}</h3>
          <ul className="mt-5">
            <FootLink to="/terms">{t("footer.terms")}</FootLink>
            <FootLink to="/privacy">{t("footer.privacy")}</FootLink>
            <FootLink to="/donation-policy">{t("footer.donationPolicy")}</FootLink>
            <FootLink to="/non-discrimination-policy">{t("footer.nonDiscrimination")}</FootLink>
            <FootLink to="/sitemap">{t("footer.siteMap")}</FootLink>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-extrabold tracking-tight !text-white md:text-xl">{t("ui.footer.contact")}</h3>
          <ul className="mt-5 space-y-4 text-base text-white/65">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <span className="block">{TRUST_INFO.address}</span>
                <a href={TRUST_INFO.mapUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-2.5 font-semibold text-white hover:text-brand md:mt-1 md:py-0.5">
                  {t("ui.footer.getDirections")} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span className="flex flex-col">
                <a href={tel(TRUST_INFO.phonePrimary)} className="py-2.5 hover:text-white md:py-0">{TRUST_INFO.phonePrimary}</a>
                <a href={tel(TRUST_INFO.phoneSecondary)} className="py-2.5 hover:text-white md:py-0">{TRUST_INFO.phoneSecondary}</a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <a href={`mailto:${TRUST_INFO.officialEmail}`} className="block break-all py-2.5 hover:text-white md:py-0">{TRUST_INFO.officialEmail}</a>
            </li>
            {/* DPDP: published Grievance Officer contact */}
            <li className="flex gap-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                <Link to="/privacy#grievance" className="block py-2.5 font-semibold text-white hover:text-brand md:py-0.5">{t("footer.grievanceOfficer")}</Link>
                {TRUST_INFO.grievanceOfficer.name && <span className="block">{TRUST_INFO.grievanceOfficer.name}</span>}
                <a href={`mailto:${TRUST_INFO.grievanceOfficer.email}`} className="block break-all py-2.5 hover:text-white md:py-0">{TRUST_INFO.grievanceOfficer.email}</a>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            {t("footer.copyright")} {t("footer.allRightsReserved")}
          </p>
          <p>
            {t("footer.designedBy")} <span className="font-semibold text-white/80">AGHHORI</span> · {t("footer.poweredBy")}{" "}
            <span className="font-semibold text-white/80">RUDHRAM</span>
          </p>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
