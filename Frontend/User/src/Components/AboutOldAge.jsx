import React from "react";

const AboutOldAge = () => {
  return (
    <section
      className="relative w-full bg-orange-500 text-white px-4 sm:px-8 md:px-16 py-12 md:py-20"
      style={{
        backgroundImage: "url('/donationtexture.png')",
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-orange-500/90"></div>

      <div className="relative max-w-5xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-6">
          About Old Age Home
        </h2>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify">
          Although <span className="font-semibold">Pujya Bharatimayya</span> firmly believed that no parent should
          ever be separated from their children, she could not ignore the
          heartbreaking reality of countless elderly individuals left helpless
          and lonely in the last stages of their lives. Her compassionate heart
          was deeply moved by their silent suffering, and she resolved to create
          a place where they could live with dignity, care, and warmth.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          Thus, the <span className="font-semibold">Old Age Home</span> under Shri Ambika Niketan Trust was
          established—not just as a shelter, but as a true home. Here, the
          elderly find a safe haven filled with comfort and respect, where they
          are not just cared for, but also valued and cherished.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          The Old Age Home provides daily care, nutritious meals, regular medical
          check-ups, and spiritual guidance to its residents. Most importantly,
          it offers companionship and a sense of belonging, ensuring that the
          final chapters of their lives are not spent in isolation, but in peace,
          dignity, and love.
        </p>
      </div>
    </section>
  );
};

export default AboutOldAge;
