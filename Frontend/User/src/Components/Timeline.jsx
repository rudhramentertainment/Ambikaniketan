import React, { useState, useRef, useEffect } from "react";

const historyData = [
  { year: "The Dream", title: "", description: "The divine dream that started it all." },
  { year: "1969", title: "Temple", description: "Foundation of Shri Ambika Niketan Temple." },
  { year: "19xx", title: "Gaushala", description: "Established Gaushala for service of cows." },
  { year: "1976", title: "Vriddhashram", description: "Opened Old Age Home for the elderly." },
  { year: "1997", title: "School", description: "Educational institution established for children." },
  { year: "2011", title: "Eye Hospital", description: "Hospital dedicated to affordable eye care." },
  { year: "2014", title: "Physiotherapy", description: "Physiotherapy center started for wellness." },
  { year: "2021", title: "Nursing", description: "Nursing services launched for healthcare support." },
  { year: "2023", title: "Research", description: "Research center launched for healthcare innovation." },
];

const Timeline = () => {
  const [hovered, setHovered] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const firstDotRef = useRef(null);
  const lastDotRef = useRef(null);

  // Scroll Handler
  const handleScroll = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const itemHeight = container.scrollHeight / historyData.length;
    const index = Math.round(container.scrollTop / itemHeight);
    setActiveIndex(index);
  };

  // Scroll To Item
  const scrollToItem = (index) => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const itemHeight = container.scrollHeight / historyData.length;
    container.scrollTo({ top: index * itemHeight, behavior: "smooth" });
  };

  // Adjust Line Position
  useEffect(() => {
    if (firstDotRef.current && lastDotRef.current && lineRef.current) {
      const first = firstDotRef.current.getBoundingClientRect();
      const last = lastDotRef.current.getBoundingClientRect();
      const containerTop = containerRef.current.getBoundingClientRect().top;

      lineRef.current.style.top = `${first.top - containerTop + first.height / 2}px`;
      lineRef.current.style.height = `${
        last.top - first.top
      }px`; // extend exactly till last dot
    }
  }, []);

  return (
    <div className="relative w-full flex">
      {/* Timeline Scrollable Area */}
      <div
        ref={containerRef}
        className="relative w-full h-[500px] overflow-y-scroll no-scrollbar py-10 pr-10"
        onScroll={handleScroll}
      >
        {/* Timeline Items Wrapper */}
        <div className="relative flex flex-col space-y-20 z-10">
          {/* Central Vertical Line that dynamically touches first & last dot */}
          <div
            ref={lineRef}
            className="absolute left-1/2 w-1 bg-[#8D2032] transform -translate-x-1/2"
          ></div>

          {historyData.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-start w-full ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Connector Dot */}
              <div
                ref={
                  index === 0
                    ? firstDotRef
                    : index === historyData.length - 1
                    ? lastDotRef
                    : null
                }
                className="absolute left-1/2 transform -translate-x-1/2 flex flex-col items-center"
              >
                <div className="w-5 h-5 rounded-full bg-[#8D2032] border-2 border-white shadow-md"></div>
              </div>

              {/* Content Box */}
              <div
                className={`bg-[#8D2032] text-white px-4 py-2 rounded shadow-lg w-56 cursor-pointer hover:scale-105 transition relative ${
                  index % 2 === 0 ? "mr-auto text-right" : "ml-auto text-left"
                }`}
              >
                <span className="font-bold">{item.year}</span>{" "}
                {item.title && <span>{item.title}</span>}

                {/* Hover Description Below */}
                {hovered === index && (
                  <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 bg-black bg-opacity-80 text-white text-sm p-3 rounded-lg shadow-2xl w-64 z-20 animate-fadeIn">
                    {item.description}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Navigation (Custom Scrollbar Style) */}
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2">
        {historyData.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToItem(i)}
            className={`w-3 h-3 rounded-full ${
              activeIndex === i ? "bg-[#8D2032]" : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
