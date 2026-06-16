"use client";

import { useRef } from "react";
import FloatingContact from "@/components/floating-contact";
import { CursorDot, SectionDivider } from "@/components/landing";
import { TECHNIQUES } from "@/constants/techniques";
import { useLandingAnimations } from "@/hooks/use-landing-animations";
import { ColombiaSection } from "@/components/landing/sections/colombia-section";
import { HeroSection } from "@/components/landing/sections/hero-section";
import { LandingFooter } from "@/components/landing/sections/landing-footer";
import { LandingNav } from "@/components/landing/sections/landing-nav";
import { MarqueeBand } from "@/components/landing/sections/marquee-band";
import { TecnicaSection } from "@/components/landing/sections/tecnica-section";
import { TestimonialsSection } from "@/components/landing/sections/testimonials-section";
import { WhyDoctorSection } from "@/components/landing/sections/why-doctor-section";

export default function ExplantacionLanding() {
  const containerRef = useRef<HTMLDivElement>(null);
  const smoothContentRef = useRef<HTMLDivElement>(null);
  const colombiaSectionRef = useRef<HTMLElement>(null);
  const whySectionRef = useRef<HTMLElement>(null);

  useLandingAnimations({
    containerRef,
    smoothContentRef,
    colombiaSectionRef,
    whySectionRef,
  });

  return (
    <>
      <CursorDot />
      <FloatingContact />
      <div
        ref={containerRef}
        className="relative overflow-hidden bg-bg text-foreground"
      >
        <div className="relative z-10">
          <LandingNav />

          <div ref={smoothContentRef}>
            <HeroSection />
            <MarqueeBand />

            <WhyDoctorSection sectionRef={whySectionRef} />

            {TECHNIQUES.map((tecnica, index) => (
              <div key={tecnica.id} id={index === 0 ? "tecnicas" : undefined}>
                <TecnicaSection tecnica={tecnica} />
              </div>
            ))}

            <SectionDivider label="Testimonios" />

            <div id="resultados">
              <TestimonialsSection />
            </div>

            <SectionDivider label="Colombia" />
            <ColombiaSection sectionRef={colombiaSectionRef} />

            <LandingFooter />
          </div>
        </div>
      </div>
    </>
  );
}
