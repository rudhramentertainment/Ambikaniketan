import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { TRUST_INFO } from "../config/trustInfo";

const Footer = () => {
  const { t } = useTranslation();
  const col = "text-[0.9375rem] text-ink-2 hover:text-accent underline-offset-4 hover:underline";
  const head = "text-base font-bold text-ink mb-4 lowercase first-letter:uppercase";
  const social = "inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-sm hover:bg-accent-hover";

  return (
    <footer className="bg-cream text-ink border-t border-orange-100">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 pt-14 md:pt-20 pb-10">
        {/* Statement: the trust in one closing line */}
        <div className=" grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-ink max-w-[22ch]">
              {t("footer.tagline")}
            </h2>
            <p className="mt-6 text-lg text-ink-2">{t("footer.trustName").toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())}</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end flex items-start gap-2">
            <a href="https://www.facebook.com/shriambikaniketansurat" target="_blank" rel="noopener noreferrer" className={social} aria-label="Facebook">
              <FaFacebookF size={18} aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/shriambikaniketantrust" target="_blank" rel="noopener noreferrer" className={social} aria-label="Instagram">
              <FaInstagram size={18} aria-hidden="true" />
            </a>
            <a href="https://www.youtube.com/@ambikaniketansurat" target="_blank" rel="noopener noreferrer" className={social} aria-label="YouTube">
              <FaYoutube size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* The links, as three columns of a printed index */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-10 border-t border-orange-200/70 pt-10">
          <div>
            <h3 className={head}>{t("footer.policies")}</h3>
            <ul className="space-y-2.5">
              <li><Link to="/terms" className={col}>{t("footer.terms")}</Link></li>
              <li><Link to="/privacy" className={col}>{t("footer.privacy")}</Link></li>
              <li><Link to="/donation-policy" className={col}>{t("footer.donationPolicy")}</Link></li>
              <li><Link to="/non-discrimination-policy" className={col}>{t("footer.nonDiscrimination") || "Non-Discrimination Policy"}</Link></li>
              <li><Link to="/sitemap" className={col}>{t("footer.siteMap")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className={head}>{t("footer.subsidiaries")}</h3>
            <ul className="space-y-2.5">
              <li><Link to="/gaushala" className={col}>{t("footer.gaushala")}</Link></li>
              <li><Link to="/oldagehome" className={col}>{t("footer.oldAgeHome")}</Link></li>
              <li><Link to="/school" className={col}>{t("footer.school")}</Link></li>
              <li><Link to="/eyehospital" className={col}>{t("footer.eyeHospital")}</Link></li>
              <li><Link to="/physiotherapy" className={col}>{t("footer.physioCenter")}</Link></li>
              <li><Link to="/nursinghospital" className={col}>{t("footer.nursing")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className={head}>{t("footer.importantLinks")}</h3>
            <ul className="space-y-2.5">
              <li><Link to="/donation" className={col}>{t("footer.donations")}</Link></li>
              <li><Link to="/gaushaladonation" className={col}>{t("footer.donateGaushala")}</Link></li>
              <li><Link to="/oldagehomedonation" className={col}>{t("footer.donateOldAge")}</Link></li>
              <li><Link to="/schooldonation" className={col}>{t("footer.donateSchool")}</Link></li>
              <li><Link to="/eyehospitaldonation" className={col}>{t("footer.donateEye")}</Link></li>
              <li><Link to="/physiotherapydonation" className={col}>{t("footer.donatePhysio")}</Link></li>
              <li><Link to="/nursinghospitaldonation" className={col}>{t("footer.donateNursing")}</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal and trust transparency, for Google and verification */}
        <dl className="mt-16 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-t border-orange-200/70 text-sm">
          <div className="pt-6 pb-6 xl:pr-6">
            <dt className="text-muted">{t("footer.regNumber") || "Trust Registration"}</dt>
            <dd className="mt-1 tabular-nums text-base font-bold">{TRUST_INFO.regNumber}</dd>
            <dd className="mt-1 text-muted leading-snug">{TRUST_INFO.regAct}</dd>
          </div>
          <div className="pt-6 pb-6 xl:px-6 xl:border-l border-orange-200/70">
            <dt className="text-muted">{t("footer.panNumber") || "Trust PAN Number"}</dt>
            <dd className="mt-1 tabular-nums text-base font-bold">{TRUST_INFO.panNumber}</dd>
            <dd className="mt-1 text-muted leading-snug">{t("footer.charitableStatus") || "Registered Public Charitable Trust"}</dd>
            <dd className="mt-1 text-muted">{t("footer.charityId") || "Charity ID:"} <span className="tabular-nums text-ink">{TRUST_INFO.charityId}</span></dd>
          </div>
          <div className="pt-6 pb-6 xl:px-6 xl:border-l border-orange-200/70">
            <dt className="text-muted">{t("footer.officialEmail") || "Official Email"}</dt>
            <dd className="mt-1"><a href={`mailto:${TRUST_INFO.officialEmail}`} className="text-base xl:text-sm 2xl:text-base font-bold break-all hover:text-accent underline-offset-4 hover:underline">{TRUST_INFO.officialEmail}</a></dd>
            <dd className="mt-1 text-muted leading-snug">{t("footer.adminContact") || "Official Administrative Contact"}</dd>
            <dd className="mt-2"><Link to="/privacy#grievance" className="underline underline-offset-4 hover:text-accent">{t("footer.grievanceOfficer")}{TRUST_INFO.grievanceOfficer.name && `: ${TRUST_INFO.grievanceOfficer.name}`}</Link></dd>
          </div>
          <div className="pt-6 pb-6 xl:pl-6 xl:border-l border-orange-200/70">
            <dt className="text-muted">{t("footer.equalOpportunityTitle") || "Equal Opportunity & Inclusion"}</dt>
            <dd className="mt-1 text-ink-2 leading-snug">{t("footer.equalOpportunityDesc") || "Charitable healthcare, elderly care, and education serving all people without discrimination."}</dd>
            <dd className="mt-2"><Link to="/non-discrimination-policy" className="underline underline-offset-4 hover:text-accent">{(t("footer.readPolicyLink") || "Read Non-Discrimination Policy").replace(/\s*→\s*$/, "")}</Link></dd>
          </div>
        </dl>

        {/* Colophon */}
        <div className="mt-10 border-t border-orange-200/70 pt-6 flex flex-col md:flex-row md:justify-between gap-2 text-sm text-muted">
          <p>{t("footer.copyright")} {t("footer.allRightsReserved")}</p>
          <p>
            {t("footer.designedBy")} <span className="text-ink">AGHHORI</span>{" "}
            {t("footer.poweredBy")} <span className="text-ink">RUDHRAM</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
