import React from "react";

const AboutGaushala = () => {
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
          About Gaushala
        </h2>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify">
          In India, the cow has always been revered as a sacred symbol of purity,
          nurturing, and selfless giving. Recognizing this deep spiritual and
          cultural significance, the late <span className="font-semibold">Pujya Bharatimayya</span> established a
          Gaushala under the Shri Ambika Niketan Trust. What began humbly with
          just two cows has now grown into a flourishing sanctuary that is home
          to more than <span className="font-semibold">160 healthy, well-cared-for cows</span>.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          At the Gaushala, compassion meets responsibility. Each cow is provided
          with nutritious food, spacious shelter, and regular medical care. The
          dedicated staff ensures that these divine companions live in a safe,
          nurturing environment where they can thrive with dignity.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          This sacred initiative is more than just animal care—it is a living
          expression of <span className="font-semibold">gau seva</span>, the timeless tradition of serving and
          protecting cows. Through this seva, Shri Ambika Niketan Trust not only
          preserves India’s cultural heritage but also inspires future
          generations to practice compassion, kindness, and respect for all
          living beings.
        </p>
      </div>
    </section>
  );
};

export default AboutGaushala;
