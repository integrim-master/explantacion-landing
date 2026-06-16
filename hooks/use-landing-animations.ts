import { useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollSmoother);

type LandingAnimationRefs = {
  containerRef: RefObject<HTMLDivElement | null>;
  smoothContentRef: RefObject<HTMLDivElement | null>;
  colombiaSectionRef: RefObject<HTMLElement | null>;
  whySectionRef: RefObject<HTMLElement | null>;
};

export function useLandingAnimations({
  containerRef,
  smoothContentRef,
  colombiaSectionRef,
  whySectionRef,
}: LandingAnimationRefs) {
  const alanProfileTlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      let smoother: ScrollSmoother | null = null;

      // 1. CONDICIÓN GLOBAL PARA ESCRITORIO Y TABLET (No Mobile)
      // Definimos que todo lo que esté aquí adentro solo se ejecute de 768px hacia arriba.
      mm.add("(min-width: 768px)", (context) => {
        // Inicializar ScrollSmoother solo si no es mobile (suele dar tirones en teléfonos)
        try {
          if (containerRef.current && smoothContentRef.current) {
            const existing = ScrollSmoother.get();
            smoother =
              existing ??
              ScrollSmoother.create({
                wrapper: containerRef.current,
                content: smoothContentRef.current,
                smooth: 1.2,
                effects: true,
                smoothTouch: 0.1,
                normalizeScroll: false,
                ignoreMobileResize: true,
              });
          }
        } catch {
          smoother = null;
        }

        // Animación de perfil de Alan
        alanProfileTlRef.current?.kill();
        gsap.set(".alan-profile-img", {
          opacity: 0,
          scale: 0.86,
          filter: "blur(12px)",
        });
        const profileTl = gsap.timeline();
        profileTl.to(".alan-profile-img", {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: "power3.out",
          clearProps: "filter",
        });
        alanProfileTlRef.current = profileTl;

        // Efecto Hover en las letras de Colombia (SplitText)
        const textColombia = SplitText.create("#colombia-heading", {
          type: "chars",
        });
        gsap.set(textColombia.chars, { display: "inline-block" });
        for (const char of textColombia.chars) {
          if (!char.textContent?.trim()) continue;
          char.addEventListener("mouseenter", () => {
            gsap.to(char, {
              y: -10,
              scale: 1.3,
              color: "#FFB261",
              rotation: gsap.utils.random(-15, 15),
              duration: 0.3,
              ease: "back.out(2)",
              overwrite: true,
            });
          });
          char.addEventListener("mouseleave", () => {
            gsap.to(char, {
              y: 0,
              scale: 1,
              color: "var(--color-foreground)",
              rotation: 0,
              duration: 0.5,
              ease: "elastic.out(1, 0.4)",
              overwrite: true,
            });
          });
        }

        // Animaciones del Hero
        const heroTl = gsap.timeline({ delay: 0.15 });
        heroTl
          .from(".hero-name", {
            opacity: 0,
            y: 60,
            duration: 1,
            ease: "power4.out",
          })
          .from(
            ".hero-specialty",
            { opacity: 0, y: 24, duration: 0.8, ease: "power3.out" },
            "-=0.6",
          )
          .from(
            ".hero-lead",
            { opacity: 0, y: 28, duration: 0.85, ease: "power3.out" },
            "-=0.6",
          )
          .from(
            ".hero-cta",
            { opacity: 0, y: 20, duration: 0.75, ease: "power3.out" },
            "-=0.5",
          );

        // Marquee infinito
        gsap.to(".marquee-inner", {
          xPercent: -50,
          ease: "none",
          duration: 22,
          repeat: -1,
        });

        // Efecto de copos (snowflakes) en la sección Colombia
        const colombiaSection = colombiaSectionRef.current;
        if (colombiaSection) {
          const flakes = gsap.utils.toArray<HTMLElement>(
            ".snowflake",
            colombiaSection,
          );
          flakes.forEach((el, i) => {
            const fall = () => {
              const h = colombiaSection.clientHeight;
              const dur = gsap.utils.random(5, 9);
              const scaleStart = gsap.utils.random(0.85, 1.05);
              const scalePop = gsap.utils.random(1.2, 1.6);
              const scaleFall = gsap.utils.random(1.55, 2.2);
              const scaleEnd = gsap.utils.random(1.7, 1.9);
              const flakeWidth = el.offsetWidth || 112;
              gsap.set(el, {
                x: gsap.utils.random(
                  0,
                  Math.max(colombiaSection.clientWidth - flakeWidth, 0),
                ),
                y: gsap.utils.random(-80, -20),
              });
              gsap
                .timeline({ onComplete: fall })
                .fromTo(
                  el,
                  { opacity: 1, scale: scaleStart },
                  { scale: scalePop, duration: 0.8, ease: "back.out(1.4)" },
                )
                .to(
                  el,
                  { y: h + 40, duration: dur, ease: "none", scale: scaleFall },
                  0.4,
                )
                .to(
                  el,
                  { opacity: 0, duration: 1.2, ease: "sine.in", scale: scaleEnd },
                  dur - 1.2,
                );
            };
            gsap.delayedCall(i * gsap.utils.random(0.4, 1.8), fall);
          });
        }


        return () => {
          textColombia.revert();
          if (colombiaSection) {
            gsap.utils
              .toArray<HTMLElement>(".snowflake", colombiaSection)
              .forEach((el) => gsap.killTweensOf(el));
          }
        };
      });

      // 2. DETALLES DE RESPONSIVE (Sub-condiciones para Nav)
      mm.add(
        {
          isDesktop: "(min-width: 1025px)",
          isTablet: "(min-width: 768px) and (max-width: 1024px)",
        },
        (context) => {
          const { isDesktop, isTablet } = context.conditions as {
            isDesktop: boolean;
            isTablet: boolean;
          };
          const tlNav = gsap.timeline({
            scrollTrigger: {
              trigger: ".hero-section",
              start: "center 25%",
              end: "bottom bottom",
              scrub: 1,
            },
          });

          tlNav.to("#nav-links", {
            xPercent: isDesktop ? -150 : isTablet ? -10 : -50,
            backdropFilter: "blur(0px)",
            backgroundColor: "transparent",
            color: "var(--color-brand)",
            fontWeight: "bold",
            ease: "none",
          });

          tlNav.to("#nav", {
            top: 0,
            backdropFilter: "blur(20px)",
            backgroundColor: "white/10",
            ease: "none",
          });

          tlNav.to(
            "#agendar-cita-button",
            {
              "--btn-blur": "0px",
              "--btn-bg-alpha": 0,
              "--btn-border-alpha": 0,
              ease: "none",
            },
            "<",
          );
        },
      );

      // 3. SECCIÓN "WHY" - ANIMACIÓN COMPLEJA CON PINNING (Solo Escritorio)
      mm.add("(min-width: 1025px)", () => {
        const section = whySectionRef.current;
        if (!section) return;
        const titleEl = section.querySelector<HTMLElement>(".why-big-title");
        const scrollHintEl = section.querySelector<HTMLElement>(".why-scroll-hint");
        const doctorContentEl = section.querySelector<HTMLElement>(".why-doctor-content");
        if (!titleEl || !doctorContentEl) return;

        gsap.set(doctorContentEl, { opacity: 0, y: 80 });
        const titleSplit = SplitText.create(titleEl, { type: "chars,words" });
        gsap.set(titleSplit.chars, { opacity: 0, y: 50 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=250%",
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
          },
        });

        tl.to(titleSplit.chars, {
          opacity: 1,
          y: 0,
          stagger: 0.03,
          duration: 0.5,
          ease: "power3.out",
        }, 0);
        tl.from(scrollHintEl, { opacity: 0, y: 20, duration: 0.4 }, 0.4);
        tl.to({}, { duration: 0.8 }, 0.8);
        tl.to(titleEl, {
          fontSize: "clamp(2.5rem, 5vw, 4rem)",
          y: "-45vh",
          opacity: 0.15,
          duration: 1,
          ease: "power3.inOut",
        }, 1.6);
        tl.to(scrollHintEl, { opacity: 0, y: -20, duration: 0.3 }, 1.6);
        tl.to(doctorContentEl, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 2.0);

        return () => {
          titleSplit.revert();
        };
      });

      mm.add("(max-width: 1024px)", () => {
        gsap.from(".why-big-title", {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: whySectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
        gsap.from(".why-doctor-content", {
          opacity: 0,
          y: 40,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".why-doctor-content",
            start: "top 85%",
            once: true,
          },
        });
      });

     
      gsap.utils.toArray<HTMLElement>(".section-eyebrow").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          x: -30,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 87%", once: true },
        });
      });

      // CLEANUP GENERAL AUTOMÁTICO
      return () => {
        mm.kill();
        smoother?.kill();
        alanProfileTlRef.current?.kill();
      };
    },
    { scope: containerRef },
  );
}