import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  useLayoutEffect(() => {
    let observer: MutationObserver | undefined;
    let timer: number | undefined;
    let frame: number | undefined;
    const resetHorizontal = () => {
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
    };
    resetHorizontal();
    if (!hash) {
      // Instant reset before paint, independent of global smooth scrolling.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      frame = requestAnimationFrame(resetHorizontal);
    } else {
      let id: string;
      try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
      const scrollToTarget = () => {
        const target = document.getElementById(id);
        if (!target) return false;
        const top = target.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" as ScrollBehavior });
        observer?.disconnect();
        return true;
      };
      if (!scrollToTarget()) {
        observer = new MutationObserver(scrollToTarget);
        observer.observe(document.body, { childList: true, subtree: true });
        timer = window.setTimeout(() => observer?.disconnect(), 5000);
      }
    }
    return () => {
      observer?.disconnect();
      if (timer !== undefined) window.clearTimeout(timer);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [pathname, hash, key]);

  return null;
};
export default ScrollToTop;
