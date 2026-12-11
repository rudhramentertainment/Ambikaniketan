import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop ensures that when a user navigates between pages or routes,
 * the window resets immediately to the top of the viewport instead of preserving
 * the prior page's scroll position.
 */
// Reload always opens at the top, so the announcement bar above the sticky header is in view.
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
