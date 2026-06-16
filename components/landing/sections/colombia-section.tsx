import Image from "next/image";
import type { RefObject } from "react";
import { FALLING_IMAGES } from "@/constants/falling-images";
import { Heading } from "@/components/ui/typography";
import { InlineCTA } from "@/components/landing/inline-cta";
import { Button } from "@/components/ui/button";

type ColombiaSectionProps = {
  sectionRef: RefObject<HTMLElement | null>;
};

export function ColombiaSection({ sectionRef }: ColombiaSectionProps) {
  return (
    <section
      ref={sectionRef}
      id="colombia"
      className="relative min-h-[70svh] py-16 md:py-24 px-6 md:px-14 overflow-hidden"
    >
      <div
        className="colombia-flakes pointer-events-none absolute inset-0 z-0"
        aria-hidden
      >
        {/* {FALLING_IMAGES.map((src, i) => (
          <div key={`colombia-snow-${i}`} className="snowflake absolute left-0 top-0 will-change-transform">
            <Image
              src={src}
              alt=""
              width={400}
              height={600}
              className="h-auto w-10 opacity-30 object-cover shadow-lg md:w-16"
              draggable={false}
            />
          </div>
        ))} */}
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,0,0,0.45) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-10 md:gap-14 items-center">
        <div className="space-y-6">
          <Heading as="h3" id="colombia-heading">
            Viajar a <span className="text-brand">Colombia</span> para una
            cirugía de senos sin implantes
          </Heading>
          <p className="text-foreground/60 text-base leading-relaxed max-w-xl">
            El Dr. Alan tiene más de dos décadas de experiencia en cirugía
            plástica, incluyendo la explantación de implantes mamarios.
            Disfrutarás de un viaje a la hermosa Colombia, donde tendrás la
            cirugía en una instalación de última generación. Después, podrás
            recuperarte en tu habitación de hotel mientras nuestro equipo se
            encarga de ti antes de regresar a casa. Las tres ciudades donde
            están ubicadas las clínicas tienen aeropuertos principales para
            mayor comodidad. Puedes utilizar nuestros servicios de conserjería
            para hacer tu recuperación aquí en Colombia más fácil y libre de
            estrés.
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=573188889992&text=Quiero%20agendar%20una%20cita"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary">Agendar cita →</Button>
          </a>
        </div>
        <div className="relative overflow-hidden rounded-2xl">
          <div className="relative overflow-hidden">
            <Image
              src="/alan.png"
              alt="Colombia"
              width={1000}
              height={1000}
              className="w-full h-auto object-cover"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 12%, black 85%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 100%)",
                maskComposite: "intersect",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 12%, black 85%, transparent 100%), linear-gradient(to right, transparent 0%, black 10%, black 100%)",
                WebkitMaskComposite: "source-in",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
