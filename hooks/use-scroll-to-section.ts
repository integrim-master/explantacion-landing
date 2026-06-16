"use client";

import { useCallback } from "react";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollSmoother);

export function useScrollToSection() {
  const scrollToSection = useCallback((id: string) => {
    const smoother = ScrollSmoother.get();

    if (smoother) {
      smoother.scrollTo(`#${id}`, true, "top 80px");
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return { scrollToSection };
}
