import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";

const Timeline = () => {
  const { t } = useTranslation();

  const historyData = [
    { year: t("timeline.dream"), title: "", description: t("timeline.dreamDesc") },
    { year: "1969", title: t("timeline.temple"), description: t("timeline.templeDesc") },
    { year: "19xx", title: t("timeline.gaushala"), description: t("timeline.gaushalaDesc") },
    { year: "1976", title: t("timeline.vriddhashram"), description: t("timeline.vriddhashramDesc") },
    { year: "1997", title: t("timeline.school"), description: t("timeline.schoolDesc") },
    { year: "2011", title: t("timeline.eyeHospital"), description: t("timeline.eyeHospitalDesc") },
    { year: "2014", title: t("timeline.physiotherapy"), description: t("timeline.physiotherapyDesc") },
    { year: "2021", title: t("timeline.nursing"), description: t("timeline.nursingDesc") },
    { year: "2023", title: t("timeline.research"), description: t("timeline.researchDesc") },
  ];
  const [hovered, setHovered] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const dotRefs = useRef([]);

  // ✅ Scroll Handler (fixed extra dots issue)
  const handleScroll = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const scrollTop = container.scrollTop;
    const scrollHeight = container.scrollHeight - container.clientHeight;
    const sectionHeight = scrollHeight / (historyData.length - 1); // ensure exact count

    const index = Math.round(scrollTop / sectionHeight);
    setActiveIndex(Math.min(historyData.length - 1, index)); // cap index
  };

  // Scroll To Item
  const scrollToItem = (index) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const scrollHeight = container.scrollHeight - container.clientHeight;
    const sectionHeight = scrollHeight / (historyData.length - 1);
    container.scrollTo({ top: index * sectionHeight, behavior: "smooth" });
  };

  // Adjust Line Position
  useEffect(() => {
    if (!lineRef.current || dotRefs.current.length < 2) return;

    const firstDot = dotRefs.current[0];
    const lastDot = dotRefs.current[dotRefs.current.length - 1];
    if (!firstDot || !lastDot) return;

    const containerTop = containerRef.current.getBoundingClientRect().top;
    const firstRect = firstDot.getBoundingClientRect();
    const lastRect = lastDot.getBoundingClientRect();

    const topPos = firstRect.top - containerTop + firstRect.height / 2 - 28;
    const height = lastRect.top - firstRect.top;

    lineRef.current.style.top = `${topPos}px`;
    lineRef.current.style.height = `${height}px`;
  }, []);

  return (
    <div className="relative w-full flex">
      {/* Timeline Scrollable Area */}
      <div
        ref={containerRef}
        className="relative w-full h-[500px] overflow-y-scroll no-scrollbar py-10 pr-10"
        onScroll={handleScroll}
      >
        <div className="relative flex flex-col space-y-20 z-10">
          {/* Center Vertical Line */}
          <div
            ref={lineRef}
            className="absolute left-1/2 w-1 bg-[#8D2032] transform -translate-x-1/2 transition-all duration-300"
          ></div>

          {historyData.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-start w-full ${index % 2 === 0 ? "justify-start" : "justify-end"
                }`}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Connector Dot */}
              <div
                ref={(el) => (dotRefs.current[index] = el)}
                className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20 "
              >
                <div className="w-5 h-5 rounded-full bg-[#8D2032] border-2 border-white shadow-md hidden md:flex"></div>
              </div>

              {/* Content Box */}
              <div
                className={`bg-[#8D2032] text-white px-4 py-2 rounded shadow-lg w-56 cursor-pointer hover:scale-105 transition relative ${index % 2 === 0 ? "mr-auto text-right" : "ml-auto text-left"
                  }`}
              >
                <span className="font-bold">{item.year}</span>{" "}
                {item.title && <span>{item.title}</span>}

                {hovered === index && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 bg-black bg-opacity-80 text-white text-sm p-3 rounded-lg shadow-2xl w-64 z-30 animate-fadeIn">
                    {item.description}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Fixed Right Side Dot Navigation — Only one per item */}
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2 z-20">
        {historyData.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToItem(i)}
            className={`w-3 h-3 rounded-full transition ${activeIndex === i ? "bg-[#8D2032]" : "bg-gray-300"
              }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
