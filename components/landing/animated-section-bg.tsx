"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export function AnimatedSectionBg({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      gsap.to(ref.current.querySelector(".orb-1"), {
        x: "30%",
        y: "-20%",
        duration: 8,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      gsap.to(ref.current.querySelector(".orb-2"), {
        x: "-25%",
        y: "25%",
        duration: 10,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
      gsap.to(ref.current.querySelector(".orb-3"), {
        x: "15%",
        y: "30%",
        duration: 13,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div className="orb-1 absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-brand/6 blur-[100px] will-change-transform" />
      <div className="orb-2 absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-brand/4 blur-[120px] will-change-transform" />
      <div className="orb-3 absolute top-1/2 left-1/2 h-[200px] w-[200px] rounded-full bg-brand/8 blur-[60px] will-change-transform" />
    </div>
  );
}
