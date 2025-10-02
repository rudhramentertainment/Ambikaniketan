import React from "react";

const AboutSchool = () => {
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
          About School
        </h2>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify">
          <span className="font-semibold">Pujya Bharatimayya</span> always
          believed that the true development of society could only be achieved
          by nurturing both religion and culture while seeking the divine
          blessings of <span className="font-semibold">Maa Saraswati</span>, the
          goddess of knowledge. Guided by this vision, she laid the foundation
          of a school dedicated to providing quality education to children from
          underprivileged and needy backgrounds.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          This institution is not merely a school, but a{" "}
          <span className="font-semibold">temple of learning</span> — a place
          where every child is given an equal opportunity to learn, grow, and
          excel. Over the years, the school has been developed into a{" "}
          <span className="font-semibold">modern educational hub</span>,
          equipped with all the necessary facilities so that children from less
          privileged families receive the same standard of education as those
          studying in larger and reputed institutions.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          Along with academic excellence, the school focuses on instilling
          discipline, values, and overall personality development. Here, students
          are nurtured to become not only knowledgeable but also responsible and
          compassionate individuals.
        </p>

        <p className="text-sm sm:text-base md:text-lg leading-relaxed text-justify mt-4">
          Through this noble initiative, Pujya Ma fulfilled her belief that{" "}
          <span className="font-semibold">Vidyadaan</span> — the act of giving
          knowledge — is the greatest of all donations. We invite you to join us
          in this sacred mission of spreading education and empowering the future
          of countless children.
        </p>
      </div>
    </section>
  );
};

export default AboutSchool;
