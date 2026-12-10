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
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-ink/60" role="status" aria-live="polite">
          <div className="flex flex-col items-center rounded-[20px] bg-white px-8 py-6 shadow-2xl">
            <img src="/loader.gif" alt="" className="h-16 w-16 object-contain" />
            <p className="mt-3 text-sm font-semibold text-ink">Loading, please wait...</p>
          </div>
        </div>
      )}
    </LoaderContext.Provider>
  );
};
