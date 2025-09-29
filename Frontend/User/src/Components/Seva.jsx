import React from "react";
import { useLocation } from "react-router-dom";

const Seva = () => {
  const location = useLocation();

  const getTitle = () => {
    if (location.pathname === "/") return "Seva";
    if (location.pathname === "/gallery") return "Gallery";
    return "Page";
  };

  const sevaItems = [
    {
      title: "Gaushala",
      image: "/Gaushala/Gaushala new51.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Vriddhashram",
      image: "/Vriddhashram/veiddhashram70.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "School",
      image: "/School/school00.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Eye Hospital",
      image: "/Eye/eye hospita89.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Physiotherapy Center",
      image: "/Physio/physiotherapy46.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Nursing College",
      image: "/Nursing/nursing08.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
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

        {/* Seva Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sevaItems.map((item, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-md overflow-hidden hover:shadow-lg transition"
            >
              {/* ✅ Image Section (smaller height) */}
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
                  {item.description}{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    Read More
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Seva;
