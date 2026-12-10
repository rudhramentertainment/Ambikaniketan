import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, RotateCw } from "lucide-react";
import { useLoader } from "../context/LoaderContext";

const Live = () => {
  const { t } = useTranslation();
  const [isRotated, setIsRotated] = useState(false);
  const { showLoader, hideLoader } = useLoader();

  useEffect(() => {
    showLoader();
    return () => hideLoader();
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-ink text-white">
      {!isRotated && (
        <div className="container-site flex h-20 items-center justify-between gap-3">
          <Link to="/" className="btn btn-ghost-light btn-sm">
            <ArrowLeft size={16} aria-hidden="true" /> <span className="hidden sm:inline">{t("header.home")}</span>
          </Link>
          <div className="flex items-center gap-3">
            <img src="/Ambikaniketanlogo.png" alt="Shri Ambika Niketan Trust" className="h-11 w-11 rounded-full bg-white object-contain p-0.5" />
            <h1 className="flex items-center gap-2 text-base font-extrabold !text-white sm:text-lg">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
              </span>
              {t("ui.liveDarshan")}
            </h1>
          </div>
          <button type="button" onClick={() => setIsRotated(true)} className="btn btn-ghost-light btn-sm md:invisible" aria-label="Rotate video">
            <RotateCw size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <div className={isRotated ? "" : "container-site flex flex-1 items-start justify-center pb-10 md:items-center"}>
        <div
          className={isRotated ? "fixed z-40 bg-black" : "aspect-video w-full max-w-6xl overflow-hidden rounded-[24px] bg-black ring-1 ring-white/10"}
          style={
            isRotated
              ? { width: "100vh", height: "100vw", transform: "rotate(90deg)", top: "calc(50% - 50vw)", left: "calc(50% - 50vh)", position: "fixed" }
              : {}
          }
        >
          <iframe
            className="h-full w-full border-0"
            src="https://api.shriambikaniketantrust.org/camera/"
            title="Live Darshan Stream"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            onLoad={hideLoader}
          />
          {isRotated && (
            <button type="button" onClick={() => setIsRotated(false)} className="btn btn-light btn-sm absolute top-4 left-4" aria-label="Rotate back">
              <RotateCw size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </main>
  );
};

export default Live;
