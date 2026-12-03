import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** New page: start at the top, unless the URL points at a section (#step-5), then go there. */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    let userMoved = false;
    const id = decodeURIComponent(hash.slice(1));
    const jump = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    const find = () => {
      if (document.getElementById(id)) jump();
      else if (tries++ < 20) requestAnimationFrame(find);
    };
    find();
    // Fonts and images above the target can shift it after the first jump; settle again unless the reader has scrolled.
    const stop = () => (userMoved = true);
    window.addEventListener("wheel", stop, { passive: true, once: true });
    window.addEventListener("touchstart", stop, { passive: true, once: true });
    window.addEventListener("keydown", stop, { once: true });
    const settle = () => !userMoved && jump();
    document.fonts?.ready.then(settle);
    const t1 = window.setTimeout(settle, 400);
    const t2 = window.setTimeout(settle, 1200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [pathname, hash]);

  return null;
}
