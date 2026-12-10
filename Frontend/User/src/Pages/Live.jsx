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
    <div className="relative w-full min-h-svh bg-ink flex flex-col items-center justify-center overflow-hidden">
      {!isRotated && (
        <div className="absolute top-0 left-0 w-full p-4 z-50 flex items-center">
          <div className="flex flex-wrap gap-3 absolute left-4">
            <button
              type="button"
              onClick={() => navigate("/")}
              aria-label="Back to Home"
              className="min-h-11 bg-paper text-ink px-4 flex items-center gap-2 hover:bg-paper-2 font-semibold cursor-pointer"
            >
              <FaArrowLeft />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <button
              type="button"
              onClick={() => setIsRotated(!isRotated)}
              aria-label="Rotate Video"
              className="md:hidden min-h-11 btn-primary px-4 flex items-center gap-2 font-semibold cursor-pointer"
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
        className={`relative flex items-center justify-center transition duration-300 ${
          isRotated
            ? "fixed z-40 bg-ink"
            : "w-full aspect-video md:w-[70%] md:h-[70vh] md:aspect-auto mt-20 md:mt-0 border border-paper/20"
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
