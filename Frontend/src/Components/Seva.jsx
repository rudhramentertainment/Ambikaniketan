import React from "react";
import { useLocation } from "react-router-dom";

const Seva = () => {
   const location = useLocation();

  // pick text based on path
  const getTitle = () => {
    if (location.pathname === "/") return "Seva";
    if (location.pathname === "/gallery") return "Gallery";
    return "Page"; // fallback text
  };
  const sevaItems = [
    {
      title: "Gaushala",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Vriddhashram",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "School",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Eye Hospital",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Physiotherapy Center",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Nursing College",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  return (
    <section
      className="relative py-12"
      style={{
        backgroundImage: `url('/seva-bg.png')`, // replace with your background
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {sevaItems.map((item, idx) => (
            <div key={idx} className="bg-white shadow-md rounded-md overflow-hidden">
              {/* Image Placeholder */}
              <div className="w-full h-40 bg-[#8D2032]"></div>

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
