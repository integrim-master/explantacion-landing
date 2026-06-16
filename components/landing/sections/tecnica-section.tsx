"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { Modal, useOverlayState } from "@heroui/react";
import type { Technique } from "@/constants/techniques";
import { AnimatedSectionBg } from "@/components/landing/animated-section-bg";
import { CaseCarouselGrid } from "@/components/landing/case-carousel-grid";
import { GridPatternBg } from "@/components/landing/grid-pattern-bg";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, SplitText);

type ProcedureVideoProps = {
  src: string;
  nombre: string;
  subtitulo: string;
  numero: string;
  poster: string;
};

export function ProcedureVideo({
  src,
  nombre,
  subtitulo,
  numero,
  poster,
}: ProcedureVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlayClick = () => {
    const el = videoRef.current;
    if (!el) return;
    if (!playing) {
      el.muted = false;
      void el
        .play()
        .then(() => setPlaying(true))
        .catch((err) => console.error("Error al reproducir:", err));
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="tecnica-video-panel relative w-full">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl bg-brand/10 blur-3xl"
      />

      <div className="group relative w-full h-[420px] sm:h-[560px] md:h-[700px] lg:h-[800px] xl:h-[780px] overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl ring-1 ring-white/5">
        <video
          ref={videoRef}
          src={src}
          playsInline
          controls={playing}
          controlsList="nodownload"
          onContextMenu={(e) => e.preventDefault()}
          loop
          muted
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => {
            const el = videoRef.current;
            if (!el) return;
            el.muted = true;
            setPlaying(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover ${playing ? "z-30" : "z-10"}`}
        />

        {!playing && poster && (
          <div className="absolute inset-0 h-full w-full z-20 pointer-events-none">
            <Image
              unoptimized
              src={poster}
              alt={`Póster: ${nombre}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
            />
          </div>
        )}

        {!playing && (
          <div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center cursor-pointer"
            onClick={handlePlayClick}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
            <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 transition-transform duration-200 hover:scale-110 active:scale-95">
              <svg
                viewBox="0 0 24 24"
                fill="white"
                className="w-7 h-7 translate-x-0.5"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-10">
              <p className="text-[9px] tracking-[0.35em] uppercase text-brand font-medium">
                Técnica {numero}
              </p>
              <p className="font-serif text-lg text-white leading-tight">
                {nombre}
              </p>
              <p className="text-[11px] text-white/50 mt-0.5">{subtitulo}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Modal simple sin dependencias ───────────────────────────────────────────

function CasoModal({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

      <div
        className="relative z-10 w-full max-w-5xl  bg-black/95 border border-white/10 rounded-2xl p-4 md:p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white text-sm"
        >
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}



export function TecnicaSection({ tecnica }: { tecnica: Technique }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const modalState = useOverlayState();
  const [dataExpand, setDataExpand] = useState<any>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      gsap.from(section.querySelector(".tecnica-numero"), {
        x: tecnica.fromLeft ? -80 : 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      });

      gsap.from(section.querySelector(".tecnica-line"), {
        scaleX: 0,
        transformOrigin: tecnica.fromLeft ? "left" : "right",
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: section, start: "top 85%", once: true },
      });

      gsap.from(section.querySelector(".tecnica-titulo"), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.1,
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
      });

      gsap.from(section.querySelector(".tecnica-label"), {
        opacity: 0,
        x: tecnica.fromLeft ? -20 : 20,
        duration: 0.7,
        ease: "power3.out",
        delay: 0.25,
        scrollTrigger: { trigger: section, start: "top 82%", once: true },
      });

      const descEl = section.querySelector(".tecnica-desc");
      if (descEl) {
        const split = SplitText.create(descEl, { type: "lines" });
        gsap.from(split.lines, {
          opacity: 0,
          y: 16,
          filter: "blur(4px)",
          stagger: 0.05,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "filter",
          scrollTrigger: { trigger: section, start: "top 78%", once: true },
          onComplete: () => split.revert(),
        });
      }

      gsap.from(section.querySelector(".tecnica-video-panel"), {
        opacity: 0,
        x: tecnica.fromLeft ? -50 : 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
      });

      gsap.from(section.querySelector(".tecnica-casos"), {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 65%", once: true },
      });

      gsap.from(section.querySelector(".tecnica-cta"), {
        opacity: 0,
        y: 18,
        duration: 0.7,
        ease: "back.out(1.4)",
        delay: 0.1,
        scrollTrigger: { trigger: section, start: "top 62%", once: true },
      });
    },
    { scope: sectionRef, dependencies: [tecnica.id] },
  );

  const ctaVariant =
    tecnica.id === "bral" || tecnica.id === "bralift"
      ? "transparent"
      : "primary";


      const hanledExpand = (data: any) => {
        modalState.open();
        setDataExpand(data);
      };

  return (
    <>
      <section
        ref={sectionRef}
        id="tecnicas"
        className="relative py-12 md:py-14 px-4 md:px-8 overflow-hidden"
      >
        <AnimatedSectionBg />
        <GridPatternBg fixed />

        <div
          className={`
            relative z-10 max-w-360 mx-auto
            flex flex-col-reverse gap-8
            lg:flex-row lg:items-stretch lg:gap-14
            ${!tecnica.fromLeft ? "lg:flex-row-reverse" : ""}
          `}
        >

          <div className="w-[88%] mx-auto sm:w-[75%] md:w-[60%] lg:w-[430px] lg:mx-0 shrink-0 flex flex-col items-center gap-4">
            <ProcedureVideo
              src={tecnica.video ?? "/BRAL/bral.mp4"}
              nombre={tecnica.nombre}
              subtitulo={tecnica.subtitulo}
              numero={tecnica.numero}
              poster={tecnica.poster}
            />

            <div className="tecnica-cta flex lg:hidden justify-center w-full">
              <a
                href={tecnica.enlaceWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant={ctaVariant} size="lg">
                  Saber más →
                </Button>
              </a>
            </div>
          </div>


          <div className="flex-1 min-w-0 flex flex-col justify-between gap-6 md:gap-8">
            <div className="flex flex-col gap-4 md:gap-8">
              <div className="flex items-center gap-4 md:gap-6">
                <span className="tecnica-numero font-serif text-[clamp(3.5rem,15vw,10rem)] leading-none text-brand/15 select-none tabular-nums shrink-0">
                  {tecnica.numero}
                </span>
                <div className="flex flex-col gap-2 flex-1 min-w-0">
                  <div className="tecnica-line h-px bg-gradient-to-r from-brand/60 to-brand/10" />
                  <h2 className="tecnica-titulo font-serif text-[clamp(1.8rem,7vw,5rem)] leading-[0.9]">
                    {tecnica.nombre}
                    <span className="block text-brand text-[0.45em] tracking-[0.1em] font-sans font-light mt-1">
                      {tecnica.subtitulo}
                    </span>
                  </h2>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="tecnica-label text-brand text-[10px] tracking-[0.4em] uppercase">
                  — Técnica {tecnica.numero}
                </p>
                <p className="tecnica-desc text-foreground/70 text-sm md:text-lg leading-relaxed whitespace-pre-line">
                  {tecnica.descripcion}
                </p>
              </div>

              <div className="flex flex-col gap-3 md:gap-4">
                <p className="text-foreground/30 text-[10px] tracking-[0.3em] uppercase flex items-center gap-2">
                  <span className="w-4 h-px bg-white/20 inline-block" />
                  Arrastra para comparar
                </p>

                <div className="tecnica-casos w-full">
                  <CaseCarouselGrid
                    cases={tecnica.imagenes}
                    onChangeExpand={hanledExpand}
                  />
                </div>

                <div className="tecnica-cta hidden lg:flex justify-start lg:ml-20">
                  <a
                    href={tecnica.enlaceWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant={ctaVariant} size="lg">
                      Saber más →
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <Modal  state={modalState}>
        <Modal.Backdrop>
          <Modal.Container size="sm"  className="bg-black/95">
            <Modal.Dialog className="relative mx-auto w-full max-w-7xl rounded-3xl bg-surface shadow-2xl">
              <Modal.CloseTrigger className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm text-white hover:bg-white/15" />

              <Modal.Header className="px-6 pt-6">
                <Modal.Heading className="font-serif text-3xl text-white">
                  {tecnica.nombre}
                </Modal.Heading>
                <p className="mt-2 text-sm text-white/60">{tecnica.subtitulo}</p>
              </Modal.Header>

              <Modal.Body className="px-6 pb-6 pt-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="space-y-2">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">
                      Antes
                    </span>
                    <img
                      src={dataExpand?.before}
                      alt={`Antes - ${tecnica.nombre}`}
                      className="rounded-3xl w-200 h-150 object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px]  tracking-[0.3em] uppercase text-brand">
                      Después
                    </span>
                    <img
                      src={dataExpand?.after}
                      alt={`Después - ${tecnica.nombre}`}
                      className="w-200 h-150 rounded-3xl object-cover "
                    />
                  </div>
                </div>
              </Modal.Body>

              
            </Modal.Dialog>
          </Modal.Container>
        </Modal.Backdrop>
      </Modal>
    </>
  );
}
