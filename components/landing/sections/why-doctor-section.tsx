import Image from "next/image";
import { ArrowDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BodyText, Eyebrow, Heading } from "@/components/ui/typography";
import { TECHNIQUE_SUMMARY } from "@/constants/techniques";
import type { RefObject } from "react";
import { GridPatternBg } from "@/components/landing/grid-pattern-bg";
import { InlineCTA } from "@/components/landing/inline-cta";

type WhyDoctorSectionProps = {
  sectionRef: RefObject<HTMLElement | null>;
};

export function WhyDoctorSection({ sectionRef }: WhyDoctorSectionProps) {
  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="relative overflow-hidden bg-bg"
      style={{ minHeight: "100svh" }}
    >
      <div className="absolute inset-0 z-10 hidden lg:flex flex-col items-center justify-center px-6 text-center">
        <h2
          className="why-big-title font-serif leading-[0.92] text-foreground font-bold"
          style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)" }}
        >
          ¿Por qué elegir al <span className="text-brand">Dr. Alan?</span>
        </h2>
        <div className="why-scroll-hint mt-14 flex flex-col items-center gap-3">
          <BodyText variant="procedure" className="text-center max-w-md text-foreground/70">
            No hay soluciones genéricas. Cada procedimiento está diseñado a tu medida con
            tecnología de vanguardia.
          </BodyText>
          <div className="mt-6 flex items-center gap-2 rounded-sm bg-white/15 backdrop-blur-xl px-5 py-2.5">
            <span className="text-brand text-xs tracking-[0.35em] uppercase font-light">
              Scroll
            </span>
            <ArrowDownIcon className="w-4 h-4 text-brand animate-bounce" />
          </div>
        </div>
      </div>

      <div  className="why-doctor-content hidden lg:flex md:absolute md:inset-0 z-20 items-center justify-center px-4 md:px-6">
        <div className="absolute inset-0 bg-bg/92 backdrop-blur-sm" />
        <div className="relative z-10 grid w-full max-w-[95rem] grid-cols-1 items-center gap-8 overflow-hidden p-6 md:grid-cols-2 md:gap-10 md:p-10 lg:p-14">
          <div className="flex h-full flex-col justify-center gap-6">
            <Eyebrow>Doctor · Colombia</Eyebrow>
            <Heading as="h2" className="font-extrabold">
              Dr. Alan <span className="text-brand">González</span>
            </Heading>
            <p className="max-w-lg text-base font-medium leading-relaxed text-brand">
              Más de 25 años dedicados a la cirugía mamaria sin implantes, con técnicas
              exclusivas y un enfoque profundamente personal.
            </p>
            <BodyText variant="procedure" className="max-w-xl text-foreground/70">
              No hay soluciones genéricas. Cada procedimiento se diseña a tu medida,
              combinando tecnología de vanguardia con un trato cercano y humano.
            </BodyText>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {TECHNIQUE_SUMMARY.map((t) => (
                <div
                  key={t.id}
                  className="rounded-lg backdrop-blur-xl bg-white/5 p-3 hover:border-brand/50 hover:bg-brand/5 transition-all duration-300"
                >
                  <p className="text-brand text-xs font-semibold tracking-wide">{t.name}</p>
                  <p className="text-foreground/50 text-xs leading-relaxed mt-1 line-clamp-2">
                    {t.description}
                  </p>
                </div>
              ))}
            </div>
           <a
              href="https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20mas%20informaci%C3%B3n%20sobre%20los%20procedimientos"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="primary" size="lg" className="mt-6">
                Agendar consulta →
              </Button>
            </a>
          </div>
          <DoctorImage />
        </div>
      </div>

      <div id="nosotros" className="relative z-30 lg:hidden flex flex-col min-h-[100svh]">
        <GridPatternBg fixed />
        <div className="flex flex-col items-center justify-center min-h-[100svh] px-6 text-center">
          <h2 className="why-big-title font-serif text-[clamp(2.8rem,8vw,5rem)] leading-[0.92] text-foreground mb-8">
            ¿Por qué elegir al <span className="text-brand">Dr. Alan?</span>
          </h2>
          <BodyText variant="procedure" className="text-center max-w-sm text-foreground/70 mb-10">
            No hay soluciones genéricas. Cada procedimiento está diseñado a tu medida.
          </BodyText>
          <div className="flex items-center gap-2 rounded-full border bg-white/10 backdrop-blur-xl px-5 py-2.5">
            <span className="text-brand text-xs tracking-[0.35em] uppercase font-light">
              Scroll
            </span>
            <ArrowDownIcon className="w-4 h-4 text-brand animate-bounce" />
          </div>
        </div>
        <div className="why-doctor-content px-4 py-12 bg-bg/95">
          <div className="flex flex-col gap-6 max-w-lg mx-auto">
            <Eyebrow>Cirujano plástico · Colombia</Eyebrow>
            <h2 className="font-serif text-[clamp(2rem,6vw,3rem)] leading-[0.95]">
              Dr. Alan <span className="text-brand">González</span>
            </h2>
            <p className="text-base font-medium leading-relaxed text-brand">
              Más de 25 años dedicados a la cirugía mamaria sin implantes.
            </p>
            <BodyText variant="procedure" className="text-foreground/70">
              Cada procedimiento se diseña a tu medida, combinando tecnología de vanguardia con
              un trato cercano y humano.
            </BodyText>
            <div className="flex gap-10 pt-2 border-t border-white/8">
              {[
                ["25+", "Años"],
                ["4", "Técnicas"],
                ["3", "Clínicas"],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-serif text-3xl text-brand">{num}</p>
                  <p className="mt-1 text-[10px] tracking-[0.3em] uppercase text-foreground/50">
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl">
              <DoctorImage />
            </div>
            <div className="flex justify-center">
              <a
                href="https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20mas%20informaci%C3%B3n%20sobre%20los%20procedimientos"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="lg">
                  Agendar consulta →
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DoctorImage() {
  return (
    <div className="relative mx-auto h-full min-h-[300px] w-full md:min-h-0">
      <div className="relative h-full w-full [mask-image:linear-gradient(to_bottom,black_0%,black_70%,black_90%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_70%,black_90%)]">
        <Image
          src="/alangonzalez_1.png"
          alt="Dr. Alan González"
          fill
          sizes="(max-width: 1024px) 90vw, 45vw"
          className="object-cover object-top"
          priority
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-bg from-0% via-bg/90 to-bg/0"
        />
      </div>
    </div>
  );
}
