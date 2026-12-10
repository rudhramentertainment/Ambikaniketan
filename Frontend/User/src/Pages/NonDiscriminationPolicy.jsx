import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { TRUST_INFO } from "../config/trustInfo";
import { HeartHandshake, Building2, Mail, Phone, MapPin } from "lucide-react";

const NonDiscriminationPolicy = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

      {/* Hero Header */}
      <section className="band-saffron pt-12 md:pt-16 pb-12 md:pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <h1 className="mb-4 text-4xl md:text-5xl font-extrabold text-white leading-tight max-w-[22ch]">
            {t("nonDiscriminationPage.title") || "Non-Discrimination & Equal Opportunity Policy"}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-[60ch] leading-relaxed">
            {t("nonDiscriminationPage.subtitle") || "Shri Ambika Niketan Trust is firmly committed to serving all human beings with unconditional dignity, equality, and compassion, strictly free from discrimination."}
          </p>
        </div>
      </section>

      {/* Trust Identifier Bar */}
      <section className="bg-paper-2 border-y border-rule py-5">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-3 text-sm text-ink-2">
            <div>
              <span className="font-bold text-ink">{t("nonDiscriminationPage.labels.organization") || "Organization:"}</span> {TRUST_INFO.name}
            </div>
            <div>
              <span className="font-bold text-ink">{t("nonDiscriminationPage.labels.regNo") || "Trust Reg No:"}</span> <span className="tabular-nums font-semibold">{TRUST_INFO.regNumber}</span>
            </div>
            <div>
              <span className="font-bold text-ink">{t("nonDiscriminationPage.labels.pan") || "PAN:"}</span> <span className="tabular-nums font-semibold">{TRUST_INFO.panNumber}</span>
            </div>
            <div>
              <span className="font-bold text-ink">{t("header.charityId") || "Charity ID:"}</span> <span className="tabular-nums font-semibold">{TRUST_INFO.charityId}</span>
            </div>
            <div>
              <span className="font-bold text-ink">{t("nonDiscriminationPage.labels.email") || "Official Email:"}</span>{" "}
              <a href={`mailto:${TRUST_INFO.officialEmail}`} className="underline underline-offset-4 decoration-1 text-ink font-semibold hover:text-accent">
                {TRUST_INFO.officialEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-16 *:max-w-3xl space-y-16">
          
          {/* Commitment Box */}
          <div className="">
            <div className="flex items-center gap-3 mb-4">
              <HeartHandshake aria-hidden="true" className="text-accent w-8 h-8 flex-shrink-0" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-ink">
                {t("nonDiscriminationPage.commitmentTitle") || "Our Core Commitment to Non-Discrimination"}
              </h2>
            </div>
            <p className="text-ink-2 text-lg leading-relaxed mb-4">
              {t("nonDiscriminationPage.commitmentP1")}
            </p>
            <p className="text-ink text-lg leading-relaxed font-semibold">
              {t("nonDiscriminationPage.commitmentP2")}
            </p>
          </div>

          {/* Institutional Breakdown */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Building2 aria-hidden="true" className="text-accent w-8 h-8 flex-shrink-0" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-ink">
                {t("nonDiscriminationPage.institutionsTitle") || "Application Across Our Charitable Institutions"}
              </h2>
            </div>
            <p className="text-lg text-ink-2 mb-8">
              {t("nonDiscriminationPage.institutionsTagline") || "Every institution operated under the stewardship of Shri Ambika Niketan Trust upholds strict equal-opportunity guidelines:"}
            </p>

            <div className="border-b border-rule">
              {institutions.map((item, idx) => (
                <div
                  key={idx}
                  className="border-t border-rule py-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-extrabold text-ink">{item.title}</h3>
                    <span className="text-sm text-muted">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-lg text-ink-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Box */}
          <div className="band-saffron rounded-2xl p-8 md:p-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              {t("nonDiscriminationPage.contactSectionTitle") || "Trust Administration & Compliance Queries"}
            </h2>
            <p className="text-paper/80 text-lg mb-8">
              {t("nonDiscriminationPage.contactSectionDesc") || "For any inquiries regarding this policy or trust operations, please contact:"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-base">
              <div className="space-y-2">
                <p className="font-bold text-paper text-lg">{TRUST_INFO.name}</p>
                <p className="text-paper/80 tabular-nums text-sm">{TRUST_INFO.regAct}</p>
                <p className="text-paper/80 tabular-nums text-sm">Reg No: {TRUST_INFO.regNumber} | PAN: {TRUST_INFO.panNumber} | Charity ID: {TRUST_INFO.charityId}</p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-paper/60" aria-hidden="true" />
                  <a href={`mailto:${TRUST_INFO.officialEmail}`} className="underline underline-offset-4 decoration-1 hover:text-paper/70">
                    {TRUST_INFO.officialEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-paper/60" aria-hidden="true" />
                  <span>{TRUST_INFO.phonePrimary} / {TRUST_INFO.phoneSecondary}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-paper/60 flex-shrink-0 mt-1" aria-hidden="true" />
                  <span>{TRUST_INFO.address}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default NonDiscriminationPolicy;
