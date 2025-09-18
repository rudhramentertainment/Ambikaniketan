import React from "react";

const Events = () => {
  const events = [
    {
      title: "Event One",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      title: "Event Two",
      description:
        "Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.",
    },
    {
      title: "Event Three",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
  ];

  return (
    <section
      className="relative py-16 text-white"
      style={{
        backgroundColor: "#f97316", // base orange
        backgroundImage: `url('/orange bg texture.png')`,
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 underline underline-offset-4">
          Upcoming Events
        </h2>

        {/* Events Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {events.map((event, idx) => (
            <div
              key={idx}
              className="bg-white text-gray-800 shadow-lg rounded-md p-6 flex flex-col items-center text-center"
            >
              {/* Placeholder for image/thumbnail */}
              <div className="w-full h-40 bg-gray-200 rounded-md mb-4"></div>

              {/* Event Title */}
              <h3 className="text-lg font-semibold text-[#8D2032] mb-2">
                {event.title}
              </h3>

              {/* Event Description */}
              <p className="text-sm md:text-base leading-relaxed">
                {event.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
