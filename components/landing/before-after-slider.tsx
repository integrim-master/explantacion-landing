"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Button } from "../ui/button";
import { ExpandIcon } from "lucide-react";
import { Modal, ModalBody } from "@heroui/react";

export function BeforeAfterSlider({
  before,
  after,
  label,
  index,
  onChangeExpand
}: {
  before: string;
  after: string;
  label: string;
  onChangeExpand: (data: any) => void;
  index: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const afterClipRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [position, setPosition] = useState(50);


  const getPercent = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return 50;
    return Math.min(
      100,
      Math.max(0, ((clientX - rect.left) / rect.width) * 100),
    );
  }, []);

  const updatePosition = useCallback((pct: number) => {
    setPosition(pct);
    if (afterClipRef.current) {
      afterClipRef.current.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      // cuando el clip cubre todo, ocultamos completamente para evitar
      // que la imagen se transparente y se vea por detrás del "antes"
      afterClipRef.current.style.visibility = pct <= 0 ? "hidden" : "visible";
    }
    if (lineRef.current) lineRef.current.style.left = `${pct}%`;
    if (handleRef.current) handleRef.current.style.left = `${pct}%`;
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updatePosition(getPercent(e.clientX));
  };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      updatePosition(getPercent(e.clientX));
    };
    const onUp = () => {
      isDragging.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [getPercent, updatePosition]);

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    updatePosition(getPercent(e.touches[0].clientX));
  };

  useEffect(() => {
    const onMove = (e: TouchEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      updatePosition(getPercent(e.touches[0].clientX));
    };
    const onEnd = () => {
      isDragging.current = false;
    };
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onEnd);
    window.addEventListener("touchcancel", onEnd);
    return () => {
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onEnd);
      window.removeEventListener("touchcancel", onEnd);
    };
  }, [getPercent, updatePosition]);

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full touch-none cursor-col-resize overflow-hidden rounded-xl select-none aspect-[4/3] sm:aspect-[4/5] md:w-80 md:h-80"
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        <div className="absolute z-10 left-2 ">
          <Button
            variant="ghost"
            onClick={() => onChangeExpand({ before, after, label })}
            size="sm"
            isIconOnly
          >
            <ExpandIcon className="text-brand " />
          </Button>
        </div>
        {/* ── ANTES — fondo base, siempre visible ── */}
        <div className="absolute inset-0">
          <Image
            src={before}
            alt={`Antes ${label}`}
            fill
            className="pointer-events-none object-cover object-top"
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 30vw"
            draggable={false}
            // forzar que no haya transparencia en el fondo
            style={{ background: "black" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* ── DESPUÉS — se revela de izquierda a derecha con clipPath ── */}
        {/* visibility hidden cuando position === 0 evita el "fantasma" */}
        <div
          ref={afterClipRef}
          className="absolute inset-0"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
            // si position es 0 (handle al extremo izquierdo), ocultar por completo
            visibility: position <= 0 ? "hidden" : "visible",
          }}
        >
          {/* fondo negro sólido detrás de la imagen "después"
            para que cuando el clip se mueva no haya transparencia */}
          <div className="absolute inset-0 bg-black" />
          <Image
            src={after}
            alt={`Después ${label}`}
            fill
            className="pointer-events-none object-cover object-top"
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 30vw"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-brand/40" />
        </div>

        {/* ── labels ── */}
        {position > 12 && (
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-white/15 backdrop-blur-md px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
            Antes
          </span>
        )}
        {position < 88 && (
          <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-brand px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-black uppercase">
            Después
          </span>
        )}

        {/* ── línea ── */}
        <div
          ref={lineRef}
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-px bg-white/90"
          style={{ left: `${position}%` }}
        >
          <div className="absolute inset-0 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
        </div>

        {/* ── handle ── */}
        <div
          ref={handleRef}
          className="pointer-events-none absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${position}%` }}
        >
          <div className="flex items-center justify-center rounded-full border-2 border-white/90 bg-white shadow-xl h-12 w-12 sm:h-10 sm:w-10 md:h-9 md:w-9">
            <svg className="h-3 w-5" viewBox="0 0 20 12" fill="none">
              <path
                d="M6 6H14M6 6L3 3M6 6L3 9M14 6L17 3M14 6L17 9"
                stroke="#000"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
     
    </>
  );
}
