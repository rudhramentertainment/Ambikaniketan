import React from 'react'
import { useTranslation } from 'react-i18next'

const AboutNursing = () => {
  const { t } = useTranslation();
  return (
    <section
      className="relative w-full  text-[#8D2032] px-4 sm:px-8 md:px-16 py-12 md:py-20"
      style={{
        backgroundImage: "url('/donationtexture.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 "></div>

      <div className="relative max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6">
          {t("aboutNursing.title")}
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify">
          {t("aboutNursing.p1")}
        </p>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          {t("aboutNursing.p2")}
        </p>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          {t("aboutNursing.p3")}
        </p>
      </div>
    </section>
  )
}

export default AboutNursing