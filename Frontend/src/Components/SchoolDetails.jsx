import React from 'react'

const SchoolDetails = () => {
    const stats = [
        { text: "We have 100 Underprivileged Children" },
        { text: "We Spend x,00,000/Month" },
        { text: "x,000/Month xxxx Expenses" },
    ];

    const otherExpenses = [
        { text: "Building Maintenance" },
        { text: "Books and Stationary" },
        { text: "Hostel Expenses" },
        { text: "Other Expenses" },
    ];

    return (
        <section
            className="relative w-full py-12 px-4 sm:px-8 lg:px-16 text-center"
            style={{
                backgroundColor: "#f97316", // orange background
                backgroundImage: "url('/donationtexture.png')", // texture image
                backgroundRepeat: "repeat",
                backgroundSize: "contain",
            }}
        >
            <div className="relative max-w-6xl mx-auto">
                {/* ✅ Top Stats Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                    {stats.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden"
                        >
                            <div className="aspect-square w-full">
                                <img
                                    src={item.img}
                                    alt={item.text}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="bg-red-900 text-white py-3 px-4 text-sm sm:text-base font-medium">
                                {item.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ✅ Other Expenses Section */}
                <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-8 text-white">
                    We have other expenses also
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    {otherExpenses.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-md shadow-lg flex flex-col overflow-hidden"
                        >
                            <div className="aspect-square w-full">
                                <img
                                    src={item.img}
                                    alt={item.text}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="bg-yellow-600 text-white py-3 px-2 text-sm sm:text-base font-medium">
                                {item.text}
                            </div>
                        </div>
                    ))}
                </div>

                {/* ✅ Donation Form */}
                <div className="bg-[#f9f0dc] p-6 sm:p-8 rounded-md shadow-lg max-w-3xl mx-auto text-left mb-8">
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="5000/-"
                            className="p-2 border border-gray-300 w-full"
                        />
                        <select className="p-2 border border-gray-300 w-full">
                            <option>Sponsor a child</option>
                            <option>Books Donation</option>
                            <option>Hostel Support</option>
                        </select>
                    </div>

                    {/* Row 2 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Sponsor an Facility"
                            className="p-2 border border-gray-300 w-full"
                        />
                        <input
                            type="text"
                            placeholder="25000/-"
                            className="p-2 border border-gray-300 w-full"
                        />
                    </div>

                    {/* Row 3 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <input
                            type="text"
                            placeholder="Any amount of your choice"
                            className="p-2 border border-gray-300 w-full"
                        />
                        <div className="flex items-center border border-gray-300">
                            <input
                                type="text"
                                placeholder="Seva Date DD/MM/YYYY"
                                className="p-2 w-full outline-none"
                            />
                            <span className="px-3 text-red-600">📅</span>
                        </div>
                    </div>

                    {/* Personal Details */}
                    <h3 className="font-medium mb-2">Personal Details</h3>
                    <input
                        type="text"
                        placeholder="Doner Name"
                        className="p-2 border border-gray-300 w-full mb-3"
                    />
                    <input
                        type="email"
                        placeholder="Email ID"
                        className="p-2 border border-gray-300 w-full mb-3"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Mob."
                            className="p-2 border border-gray-300 w-full"
                        />
                        <div className="flex items-center border border-gray-300">
                            <input
                                type="text"
                                placeholder="DOB: DD/MM/YYYY"
                                className="p-2 w-full outline-none"
                            />
                            <span className="px-3 text-red-600">📅</span>
                        </div>
                    </div>
                </div>

                {/* ✅ Consent + Checkboxes + Donate Button */}
                <div className="bg-transparent text-left max-w-3xl mx-auto">
                    <p className="text-white mb-4">
                        By continuing, you are agreeing to{" "}
                        <a href="#" className="underline text-blue-200">
                            Terms of Use and Privacy Policy
                        </a>
                    </p>

                    <div className="space-y-3 mb-6 text-white">
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span>I would like to receive 80(G) Certificate</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span>I would like to visit the Gaushala Facility</span>
                        </label>
                        <label className="flex items-center space-x-2">
                            <input type="checkbox" className="w-4 h-4" />
                            <span>
                                I wish to receive updates from Shri Ambika Niketan Trust
                            </span>
                        </label>
                    </div>

                    <div className="text-center">
                        <button className="bg-[#8D2032] text-white px-8 py-3 rounded-md shadow transition">
                            Donate Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default SchoolDetails
