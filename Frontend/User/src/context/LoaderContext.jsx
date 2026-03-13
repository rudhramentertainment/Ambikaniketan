import React, { createContext, useContext, useState } from "react";

// Create context
const LoaderContext = createContext();

// Export custom hook
export const useLoader = () => useContext(LoaderContext);

// Provider
export const LoaderProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);

  const showLoader = () => setLoading(true);
  const hideLoader = () => setLoading(false);

  return (
    <LoaderContext.Provider value={{ loading, showLoader, hideLoader }}>
      {children}

      {/* 🔥 Loader overlay with your GIF */}
      {loading && (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/60 z-[9999]">
          {/* Replace the path below with your actual gif filename */}
          <img
            src="/loader.gif"
            alt="Loading..."
            className="w-24 h-24 object-contain animate-pulse"
          />
          <p className="text-yellow-300 mt-4 text-lg font-semibold">
            Loading, please wait...
          </p>
        </div>
      )}
    </LoaderContext.Provider>
  );
};
