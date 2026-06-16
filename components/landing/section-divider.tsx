"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function SectionDivider({ label }: { label?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.utils
        .toArray<HTMLElement>(".divider-line", ref.current)
        .forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 90%",
              once: true,
            },
          });
        });
      gsap.from(ref.current.querySelector(".divider-label"), {
        opacity: 0,
        y: 10,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative z-10 w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-px w-1/2 bg-brand/20 blur-[20px]" />
      </div>
      <div className="relative mx-auto flex max-w-7xl items-center gap-6 px-6 py-6 md:px-14">
        <div className="divider-line h-px flex-1 bg-gradient-to-r from-transparent via-brand/40 to-brand/20" />
        {label && (
          <span className="divider-label shrink-0 text-[10px] font-light tracking-[0.4em] text-brand/60 uppercase">
            {label}
          </span>
        )}
        <div className="divider-label relative h-4 w-4 shrink-0">
          <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-brand/40" />
          <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-brand/40" />
        </div>
        <div className="divider-line h-px flex-1 bg-gradient-to-l from-transparent via-brand/40 to-brand/20" />
      </div>
    </div>
  );
}
