import React from "react";
import { useLocation, Link } from "react-router-dom";

const Seva = () => {
  const location = useLocation();
  const isGalleryPage = location.pathname === "/gallery";

  const getTitle = () => {
    if (location.pathname === "/") return "Seva";
    if (location.pathname === "/gallery") return "Gallery";
    return "Page";
  };

  // ✅ Static images array (for gallery page)
  const images = [
    "/Gallery/1992 Ambikaniketan Mandir 24th Anniversary10.jpg",
    "/Gallery/1992 Ambikaniketan Mandir 24th Anniversary15.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening07.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening10.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening11.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening12.jpg",
    "/Gallery/2001 Aarogya Bhavan Opening14.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital05.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital07.jpg",
    "/Gallery/Ranitalav Opening - Diagnostic Hospital08.jpg",
  ];

  // ✅ Seva items (for home page)
  const sevaItems = [
    {
      title: "Gaushala",
      image: "/Gaushala/Gaushala new51.jpg",
      description:
        "Providing shelter, food, and care for over 160 cows as part of our sacred Gau Seva tradition.",
      link: "/gaushala",
    },
    {
      title: "Vriddhashram",
      image: "/Vriddhashram/veiddhashram70.jpg",
      description:
        "A home of dignity and care for the elderly, offering companionship, medical support, and peace.",
      link: "/oldagehome",
    },
    {
      title: "School",
      image: "/School/school00.jpg",
      description:
        "Offering quality education to underprivileged children and shaping their future with values and discipline.",
      link: "/school",
    },
    {
      title: "Eye Hospital",
      image: "/Eye/eye hospita89.jpg",
      description:
        "Providing affordable eye care services and bringing the gift of vision to those in need.",
      link: "/eyehospital",
    },
    {
      title: "Physiotherapy Center",
      image: "/Physio/physiotherapy46.jpg",
      description:
        "Helping patients recover mobility and improve their quality of life through expert physiotherapy services.",
      link: "/physiotherapy",
    },
    {
      title: "Nursing College",
      image: "/Nursing/nursing08.jpg",
      description:
        "Training compassionate nurses to serve society with skill, empathy, and dedication.",
      link: "/nursinghospital",
    },
  ];

  return (
    <section
      className="relative py-12"
      style={{
        backgroundImage: `url('/seva-bg.png')`,
        backgroundRepeat: "repeat",
        backgroundSize: "contain",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 underline underline-offset-4 text-[#8D2032]">
          {getTitle()}
        </h2>

        {/* Conditional Rendering */}
        {isGalleryPage ? (
          // ✅ Show Gallery Images Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((src, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition transform hover:scale-[1.02] bg-white"
              >
                <img
                  src={src}
                  alt={`Gallery Image ${idx + 1}`}
                  className="w-full h-48 sm:h-56 md:h-64 object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          // ✅ Show Seva Cards Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {sevaItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition"
              >
                {/* Image Section */}
                <div className="w-full h-32 md:h-40 lg:h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-[#8D2032] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-3">
                    <Link
                      to={item.link}
                      className="text-blue-600 hover:underline font-medium"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Seva;
