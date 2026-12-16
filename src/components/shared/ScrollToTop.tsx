"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "lenis/react";

export const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  return (
    <button
      type="button"
      onClick={goTop}
      aria-label="Scroll to top"
      className={`fixed right-5 bottom-5 z-40 flex size-12 items-center justify-center rounded-full bg-linear-to-br from-gold-light to-gold-dark text-brand-950 shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 active:scale-90 ${
        visible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp size={22} />
    </button>
  );
};
