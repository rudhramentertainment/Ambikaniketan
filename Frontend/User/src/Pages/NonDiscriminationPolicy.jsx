import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { TRUST_INFO } from "../config/trustInfo";
import { ShieldCheck, HeartHandshake, Building2, Mail, Phone, MapPin } from "lucide-react";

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
      <section className="relative bg-gradient-to-b from-[#8D2032] via-[#781827] to-[#5e121e] py-16 md:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 max-w-5xl text-center relative z-10">
          <span className="inline-flex items-center gap-2 bg-white/15 text-yellow-300 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full backdrop-blur-sm border border-white/20 mb-4 uppercase tracking-wider">
            <ShieldCheck size={16} />
            {t("nonDiscriminationPage.badge") || "OFFICIAL TRUST POLICY"}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            {t("nonDiscriminationPage.title") || "Non-Discrimination & Equal Opportunity Policy"}
          </h1>
          <p className="text-white/90 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            {t("nonDiscriminationPage.subtitle") || "Shri Ambika Niketan Trust is firmly committed to serving all human beings with unconditional dignity, equality, and compassion, strictly free from discrimination."}
          </p>
        </div>
      </section>

      {/* Trust Identifier Bar */}
      <section className="bg-[#fcf8f2] border-b border-[#e9dfce] py-4">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs md:text-sm text-gray-700">
            <div>
              <span className="font-bold text-[#8D2032]">{t("nonDiscriminationPage.labels.organization") || "Organization:"}</span> {TRUST_INFO.name}
            </div>
            <div>
              <span className="font-bold text-[#8D2032]">{t("nonDiscriminationPage.labels.regNo") || "Trust Reg No:"}</span> <span className="font-mono font-semibold">{TRUST_INFO.regNumber}</span>
            </div>
            <div>
              <span className="font-bold text-[#8D2032]">{t("nonDiscriminationPage.labels.pan") || "PAN:"}</span> <span className="font-mono font-semibold">{TRUST_INFO.panNumber}</span>
            </div>
            <div>
              <span className="font-bold text-[#8D2032]">{t("header.charityId") || "Charity ID:"}</span> <span className="font-mono font-semibold">{TRUST_INFO.charityId}</span>
            </div>
            <div>
              <span className="font-bold text-[#8D2032]">{t("nonDiscriminationPage.labels.email") || "Official Email:"}</span>{" "}
              <a href={`mailto:${TRUST_INFO.officialEmail}`} className="underline text-[#8D2032] font-semibold">
                {TRUST_INFO.officialEmail}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl space-y-12">
          
          {/* Commitment Box */}
          <div className="bg-gradient-to-br from-amber-50/70 to-rose-50/50 rounded-3xl p-8 md:p-10 border border-amber-200/60 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4">
              <HeartHandshake className="text-[#8D2032] w-8 h-8" />
              <h2 className="text-2xl font-bold text-[#8D2032]">
                {t("nonDiscriminationPage.commitmentTitle") || "Our Core Commitment to Non-Discrimination"}
              </h2>
            </div>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4">
              {t("nonDiscriminationPage.commitmentP1")}
            </p>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed font-medium">
              {t("nonDiscriminationPage.commitmentP2")}
            </p>
          </div>

          {/* Institutional Breakdown */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="text-[#8D2032] w-7 h-7" />
              <h2 className="text-2xl font-bold text-gray-900">
                {t("nonDiscriminationPage.institutionsTitle") || "Application Across Our Charitable Institutions"}
              </h2>
            </div>
            <p className="text-sm md:text-base text-gray-600 mb-8">
              {t("nonDiscriminationPage.institutionsTagline") || "Every institution operated under the stewardship of Shri Ambika Niketan Trust upholds strict equal-opportunity guidelines:"}
            </p>

            <div className="space-y-6">
              {institutions.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-[#8D2032]/40 transition-all shadow-xs hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-[#8D2032]">{item.title}</h3>
                    <span className="text-[11px] font-bold uppercase tracking-wider bg-[#8D2032]/10 text-[#8D2032] px-3 py-1 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Box */}
          <div className="bg-[#8D2032] text-white rounded-3xl p-8 md:p-10 shadow-xl">
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              {t("nonDiscriminationPage.contactSectionTitle") || "Trust Administration & Compliance Queries"}
            </h2>
            <p className="text-white/80 text-sm mb-6">
              {t("nonDiscriminationPage.contactSectionDesc") || "For any inquiries regarding this policy or trust operations, please contact:"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <p className="font-bold text-yellow-300">{TRUST_INFO.name}</p>
                <p className="text-white/90 font-mono text-xs">{TRUST_INFO.regAct}</p>
                <p className="text-white/90 font-mono text-xs">Reg No: {TRUST_INFO.regNumber} | PAN: {TRUST_INFO.panNumber} | Charity ID: {TRUST_INFO.charityId}</p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-yellow-300" />
                  <a href={`mailto:${TRUST_INFO.officialEmail}`} className="underline hover:text-yellow-200">
                    {TRUST_INFO.officialEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-yellow-300" />
                  <span>{TRUST_INFO.phonePrimary} / {TRUST_INFO.phoneSecondary}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-yellow-300 flex-shrink-0 mt-0.5" />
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
