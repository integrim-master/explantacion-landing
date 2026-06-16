'use client'
import { Button } from "@/components/ui/button";
import { BodyText, Heading } from "@/components/ui/typography";
import { useScrollToSection } from "@/hooks/use-scroll-to-section";

export function HeroSection() {
  const {scrollToSection} = useScrollToSection();
  return (
    <section className="hero-section relative w-full h-[100svh] overflow-hidden">
      <div
        data-speed="0.5"
        aria-hidden
        id="home"
        className="pointer-events-none absolute inset-0 scale-105 bg-[url('/alangonzalez_cx.png')] bg-cover bg-center"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-black/40 to-black/70"
      />
      <div className="flex p-4 w-full flex-col z-10 absolute bottom-20 text-center gap-4">
        <span className="hero-specialty text-brand text-4xl tracking-[0.35em] uppercase font-light whitespace-nowrap">
          Doctor
        </span>
        <Heading as="h1" className="hero-name text-foreground font-extrabold text-center">
          Alan <span className="text-brand">González</span>
        </Heading>
        <BodyText variant="default" className="hero-lead !text-brand text-center">
          Más de 25 años transformando vidas con{" "}
          <strong>técnicas exclusivas</strong> sin implantes mamarios.
        </BodyText>
        <div className="hero-cta flex flex-col items-center md:flex-row justify-center gap-4 md:gap-6">
          <a
            href="https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20agendar%20una%20cita%20con%20el%20doctor%20Alan"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="lg">
              Agendar cita
            </Button>
          </a>
          <Button variant="transparent" size="lg" onClick={() => scrollToSection("tecnicas")}>
            Ver técnicas ↓
          </Button>
        </div>
      </div>
    </section>
  );
}
