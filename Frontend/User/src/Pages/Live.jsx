import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const Live = () => {
  return (
    <>
      <Header />

      {/* Full-screen YouTube live video */}
      <div className="w-full h-screen bg-black flex items-center justify-center">
        <iframe
          className="w-full h-full"
          src="http://api.shriambikaniketantrust.org:8889/camera"
          title="YouTube Live Stream"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>
      <Footer />
    </>
  );
};

export default Live;
