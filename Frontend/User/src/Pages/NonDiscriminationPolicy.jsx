import React from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import PageHero from "../Components/ui/PageHero";
import { TRUST_INFO } from "../config/trustInfo";
import { ShieldCheck, HeartHandshake, Building2, Mail, Phone, MapPin } from "lucide-react";

const NonDiscriminationPolicy = () => {
  const { t } = useTranslation();


  const institutions = [
    {
      title: t("nonDiscriminationPage.oldAgeHomeTitle") || "1. Ananddham Old Age Home (Vriddhashram)",
      desc: t("nonDiscriminationPage.oldAgeHomeDesc") || "Provides safe shelter, comprehensive medical care, wholesome meals, and emotional companionship to senior citizens. Admission and care are extended to any elder in need, entirely regardless of their religion, caste, or background.",
      tag: t("nonDiscriminationPage.tags.oldAge") || "Elderly Care Open to All"
    },
    {
      title: t("nonDiscriminationPage.eyeHospitalTitle") || "2. K.P. Sanghvi Eye Institute (Eye Hospital)",
      desc: t("nonDiscriminationPage.eyeHospitalDesc") || "Delivers comprehensive ophthalmic consultations, diagnostic screenings, and cataract surgeries. Free and subsidized medical treatments are accessible to all patients regardless of faith or economic standing.",
      tag: t("nonDiscriminationPage.tags.eye") || "Universal Healthcare"
    },
    {
      title: t("nonDiscriminationPage.physioTitle") || "3. Shri Ambika Niketan Physiotherapy Centre",
      desc: t("nonDiscriminationPage.physioDesc") || "Provides modern rehabilitation and physical therapy treatments to restore mobility and alleviate pain for any patient needing therapeutic intervention.",
      tag: t("nonDiscriminationPage.tags.physio") || "Rehabilitation For All"
    },
    {
      title: t("nonDiscriminationPage.schoolTitle") || "4. Shri Ambika Niketan Secondary & Higher Secondary School",
      desc: t("nonDiscriminationPage.schoolDesc") || "Fosters inclusive education, moral development, and holistic learning for children from all communities without religious or caste prerequisites.",
      tag: t("nonDiscriminationPage.tags.school") || "Inclusive Education"
    },
    {
      title: t("nonDiscriminationPage.nursingTitle") || "5. Shri Ambika Niketan School of Nursing",
      desc: t("nonDiscriminationPage.nursingDesc") || "Trains students of all backgrounds in the noble profession of healthcare and nursing, empowering youth while strengthening community health infrastructure.",
      tag: t("nonDiscriminationPage.tags.nursing") || "Equal Opportunity Training"
    },
    {
      title: t("nonDiscriminationPage.gaushalaTitle") || "6. Gaushala & Animal Welfare",
      desc: t("nonDiscriminationPage.gaushalaDesc") || "Dedicated to the humane shelter, veterinary treatment, feeding, and lifelong protection of cows and injured animals.",
      tag: t("nonDiscriminationPage.tags.gaushala") || "Animal Welfare & Compassion"
    },
    {
      title: t("nonDiscriminationPage.annakshetraTitle") || "7. Daily Annakshetra & Free Community Nourishment",
      desc: t("nonDiscriminationPage.annakshetraDesc") || "Serves wholesome, freshly prepared hot meals every day to pilgrims, destitute persons, and daily visitors freely, welcoming every person without questioning their religion or social standing.",
      tag: t("nonDiscriminationPage.tags.annakshetra") || "Hunger Relief For Everyone"
    }
  ];

  return (
    <>
      <Header />
      <main>
        <PageHero compact eyebrow={t("nonDiscriminationPage.badge")} title={t("nonDiscriminationPage.title")} subtitle={t("nonDiscriminationPage.subtitle")} />

        {/* Trust identifiers */}
        <div className="border-b border-line bg-cream">
          <dl className="container-site flex flex-wrap gap-x-8 gap-y-2 py-4 text-sm">
            <div className="flex gap-1.5"><dt className="font-bold text-ink">{t("nonDiscriminationPage.labels.organization")}</dt><dd>{TRUST_INFO.name}</dd></div>
            <div className="flex gap-1.5"><dt className="font-bold text-ink">{t("nonDiscriminationPage.labels.regNo")}</dt><dd>{TRUST_INFO.regNumber}</dd></div>
            <div className="flex gap-1.5"><dt className="font-bold text-ink">{t("nonDiscriminationPage.labels.pan")}</dt><dd>{TRUST_INFO.panNumber}</dd></div>
            <div className="flex gap-1.5"><dt className="font-bold text-ink">{t("header.charityId")}</dt><dd>{TRUST_INFO.charityId}</dd></div>
            <div className="flex gap-1.5"><dt className="font-bold text-ink">{t("nonDiscriminationPage.labels.email")}</dt><dd><a href={`mailto:${TRUST_INFO.officialEmail}`} className="font-semibold text-brand-dark underline">{TRUST_INFO.officialEmail}</a></dd></div>
          </dl>
        </div>

        <div className="bg-canvas py-12 md:py-16">
          <div className="container-site max-w-4xl space-y-10">
            <section className="card p-6 sm:p-10">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-dark"><HeartHandshake size={22} aria-hidden="true" /></span>
                <h2 className="text-2xl font-extrabold tracking-tight">{t("nonDiscriminationPage.commitmentTitle")}</h2>
              </div>
              <p className="mt-5 text-base leading-relaxed text-body md:text-lg">{t("nonDiscriminationPage.commitmentP1")}</p>
              <p className="mt-4 text-base leading-relaxed font-medium text-ink md:text-lg">{t("nonDiscriminationPage.commitmentP2")}</p>
            </section>

            <section>
              <div className="flex items-center gap-3">
                <Building2 className="h-7 w-7 text-ink" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold tracking-tight">{t("nonDiscriminationPage.institutionsTitle")}</h2>
              </div>
              <p className="mt-3 text-muted">{t("nonDiscriminationPage.institutionsTagline")}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {institutions.map((item) => (
                  <article key={item.title} className="card p-6">
                    <p className="chip-maroon"><ShieldCheck size={13} aria-hidden="true" /> {item.tag}</p>
                    <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-body">{item.desc}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="rounded-[20px] bg-ink p-6 text-white sm:p-10">
              <h2 className="text-xl font-extrabold !text-white md:text-2xl">{t("nonDiscriminationPage.contactSectionTitle")}</h2>
              <p className="mt-2 text-sm text-white/70">{t("nonDiscriminationPage.contactSectionDesc")}</p>
              <div className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="font-bold text-brand">{TRUST_INFO.name}</p>
                  <p className="text-white/70">{TRUST_INFO.regAct}</p>
                  <p className="text-white/70">Reg No: {TRUST_INFO.regNumber} · PAN: {TRUST_INFO.panNumber} · Charity ID: {TRUST_INFO.charityId}</p>
                </div>
                <ul className="space-y-2.5 text-white/85">
                  <li className="flex items-center gap-2"><Mail size={16} className="shrink-0 text-brand" aria-hidden="true" /><a href={`mailto:${TRUST_INFO.officialEmail}`} className="break-all underline">{TRUST_INFO.officialEmail}</a></li>
                  <li className="flex items-center gap-2"><Phone size={16} className="shrink-0 text-brand" aria-hidden="true" /><span>{TRUST_INFO.phonePrimary} / {TRUST_INFO.phoneSecondary}</span></li>
                  <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /><span>{TRUST_INFO.address}</span></li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NonDiscriminationPolicy;
