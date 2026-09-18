import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { MdScreenRotation } from "react-icons/md";
import { useLoader } from "../Context/LoaderContext";

const Live = () => {
  const navigate = useNavigate();
  const [isRotated, setIsRotated] = useState(false);
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    showLoader();
    return () => hideLoader();
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden">
      {!isRotated && (
        <div className="absolute top-0 left-0 w-full p-4 z-50 flex items-center">
          <div className="flex flex-wrap gap-3 absolute left-4">
            <button
              onClick={() => navigate("/")}
              className="bg-[#8D2032] text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-[#6b1826] transition-all font-semibold shadow-md cursor-pointer"
            >
              <FaArrowLeft />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <button
              onClick={() => setIsRotated(!isRotated)}
              className="md:hidden bg-[#f97316] text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-[#ea580c] transition-all font-semibold shadow-md cursor-pointer"
            >
              <MdScreenRotation />
              <span className="hidden sm:inline">Rotate Video</span>
            </button>
          </div>
          <div className="mx-auto flex justify-center w-full max-w-[150px] pointer-events-none">
            <img
              src="/Ambikaniketanlogo.png"
              alt="Website Logo"
              className="h-14 w-14 md:h-20 md:w-20 drop-shadow-md"
            />
          </div>
        </div>
      )}

      <div
        className={`relative flex items-center justify-center transition-all duration-300 ${
          isRotated
            ? "fixed z-40 bg-black"
            : "w-full aspect-video md:w-[70%] md:h-[70vh] md:aspect-auto mt-20 md:mt-0 p-1 md:p-2 bg-gradient-to-r from-[#8D2032] via-[#f97316] to-[#8D2032] rounded-xl"
        }`}
        style={
          isRotated
            ? {
                width: "100vh",
                height: "100vw",
                transform: "rotate(90deg)",
                top: "calc(50% - 50vw)",
                left: "calc(50% - 50vh)",
                position: "fixed",
              }
            : {}
        }
      >
        <div
          className={`w-full h-full bg-black flex items-center justify-center relative ${
            !isRotated && "rounded-lg overflow-hidden"
          }`}
        >
          <iframe
            className="w-full h-full"
            src="https://api.shriambikaniketantrust.org/camera/"
            title="Live Darshan Stream"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={hideLoader}
          />
        </div>
      </div>
    </div>
  );
};

export default Live;
