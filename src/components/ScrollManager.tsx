import { useEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

/**
 * Starts at the top whenever the site is opened or refreshed.
 * After that, scrolls to the section named in the URL, or to the top of a newly opened page.
 */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const navigate = useNavigate();
  const opening = useRef(true);

  // The browser would return to the old position after a refresh. Switched back on once the page
  // has loaded, so the Back button still works as usual.
  useEffect(() => {
    history.scrollRestoration = "manual";
    const restore = () => setTimeout(() => (history.scrollRestoration = "auto"), 500);
    if (document.readyState === "complete") restore();
    else window.addEventListener("load", restore, { once: true });
  }, []);

  useEffect(() => {
    if (opening.current) {
      opening.current = false;
      window.scrollTo({ top: 0, behavior: "instant" });
      // Forget the section from last time, or the next refresh would jump to it again.
      if (hash) navigate(pathname, { replace: true });
      return;
    }
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, navigationType, navigate]);

  return null;
};

export default ScrollManager;
