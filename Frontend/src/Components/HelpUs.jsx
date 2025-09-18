import React from "react";

const HelpUs = () => {
  return (
    <section
      className="relative py-12 text-white"
      style={{
        backgroundColor: "#f97316", 
        backgroundImage: `url('/donationtexture.png')`, 
        backgroundRepeat: "repeat",
        backgroundSize: "cover",
      }}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Help Us To Help Others
        </h2>

        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Side Text */}
          <div className="space-y-6 text-sm md:text-base leading-relaxed">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
              accumsan lacus vel facilisis.
            </p>
          </div>

          {/* Right Side Donation Box */}
          <div className="bg-orange-500/90 text-white p-6 rounded-lg shadow-lg border border-white">
            {/* Frequency */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Frequency</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-white text-orange-600 font-semibold py-2 rounded hover:bg-gray-100">
                  One Time
                </button>
                <button className="bg-white text-orange-600 font-semibold py-2 rounded hover:bg-gray-100">
                  Monthly
                </button>
              </div>
            </div>

            {/* Amount */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Amount</h3>
              <div className="grid grid-cols-3 gap-3">
                {["101/-", "201/-", "501/-", "1001/-", "5001/-", "Other"].map(
                  (amount, idx) => (
                    <button
                      key={idx}
                      className="bg-white text-orange-600 font-semibold py-2 rounded hover:bg-gray-100"
                    >
                      {amount}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Donate Button */}
            <button className="w-full bg-white text-orange-600 font-bold py-3 rounded hover:bg-gray-100">
              Donate
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpUs;
