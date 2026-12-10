import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            // Once visible, we stop observing to keep it active
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null, // Viewport
        // Reveal just before content scrolls in, so the user never scrolls into blank space
        rootMargin: "0px 0px 15% 0px",
        threshold: 0,
      },
    );

    // A small delay ensures the DOM has fully rendered after page navigation
    const timer = setTimeout(() => {
      document
        .querySelectorAll("section, footer, .reveal-on-scroll, [data-scroll-motion]")
        .forEach((el) => observer.observe(el));
    }, 150);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
};
