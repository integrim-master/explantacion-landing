"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import gsap from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollSmoother, ScrollToPlugin);

function scrollToSection(id: string) {
  const smoother = ScrollSmoother.get();

  if (smoother) {
 
    smoother.scrollTo(`#${id}`, true, "top 80px");
  } else {

    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
}

export function LandingNav() {
  return (
    <nav
      id="nav"
      className="fixed top-4 right-0 left-0 z-50 hidden w-full items-center justify-between px-6 md:flex"
    >
      <Image
        src="/logo.png"
        alt="Logo"
        width={40}
        height={40}
        style={{ height: "auto" }}
        className="w-10 h-10"
      />
      <div
        id="nav-links"
        className="flex text-foreground items-center gap-8 px-8 py-2.5 rounded-sm backdrop-blur-2xl bg-black/8 dark:bg-white/8 border-white/15 text-xs tracking-[0.15em] uppercase"
      >
        <button
          onClick={() => scrollToSection("tecnicas")}
          className="hover:text-brand transition-colors uppercase duration-300 cursor-pointer"
        >
          Técnicas
        </button>
        <button
          onClick={() => scrollToSection("resultados")}
          className="hover:text-brand transition-colors uppercase duration-300 cursor-pointer"
        >
          Testimonios
        </button>
        {/* <button
          onClick={() => scrollToSection("nosotros")}
          className="hover:text-brand transition-colors uppercase duration-300 cursor-pointer"
        >
          Nosotros
        </button> */}
           <button
          onClick={() => scrollToSection("contacto")}
          className="hover:text-brand transition-colors uppercase duration-300 cursor-pointer"
        >
          Contacto
        </button>
      </div>
      <div className="flex items-center gap-3">
        <a
          href="https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20agendar%20una%20cita%20con%20el%20doctor%20Alan"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            id="agendar-cita-button"
            variant="borderless"
            size="sm"
            className="glass-button !text-brand"
            style={
              {
                "--btn-blur": "24px",
                "--btn-bg-alpha": 0.2,
                "--btn-border-alpha": 0.2,
              } as React.CSSProperties
            }
          >
            Agendar cita
          </Button>
        </a>
      </div>
    </nav>
  );
}