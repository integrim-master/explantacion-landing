"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image"; // Componente nativo de Next.js para la miniatura
import Hls from "hls.js";

export type VerticalTestimonialVideoProps = {
  id: number;
  name: string;
  city: string;
  technique: string;
  video: string;      // URL HLS (.m3u8) desde Bunny Stream
  thumbnail: string;  // URL Miniatura (.jpg) desde Bunny Stream
};

export function VerticalTestimonialVideo({
  id,
  name,
  city,
  technique,
  video,
  thumbnail,
}: VerticalTestimonialVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !video) return;
    let hls: Hls | null = null;

    if (videoEl.canPlayType("application/vnd.apple.mpegurl")) {
      videoEl.src = video;
    } else if (Hls.isSupported()) {
      hls = new Hls({ maxMaxBufferLength: 10 });
      hls.loadSource(video);
      hls.attachMedia(videoEl);
    }
    return () => {
      hls?.destroy();
    };
  }, [video]);

  // Función para activar el video al hacer clic en el contenedor o botón
  const handlePlayVideo = () => {
    const el = videoRef.current;
    if (!el) return;
    void el.play().catch(() => {});
  };

  return (
    <article className="flex h-full w-full flex-col ">
      <div
        onClick={handlePlayVideo}
        className="group relative mx-auto aspect-[9/16] w-full max-w-[348px] overflow-hidden rounded-lg border border-white/10 bg-black/50 shadow-md sm:max-w-[168px] md:max-w-[200px] lg:max-w-none lg:rounded-xl lg:shadow-lg cursor-pointer"
      >
        {/* VIDEO REAL */}
        <video
          id={`testimonial-video-${id}-${name}`}
          ref={videoRef}
          playsInline
          controls={playing} // Solo muestra los controles nativos una vez esté reproduciéndose
          loop
          muted
          onPause={() => {
            const el = videoRef.current;
            if (el) el.muted = true;
            setPlaying(false);
          }}
          onPlay={() => {
            const el = videoRef.current;
            if (!el) return;

            // Pausar los otros videos del carrusel automáticamente
            const allVideos = document.querySelectorAll('video[id^="testimonial-video-"]');
            allVideos.forEach((v) => {
              if (v !== el) (v as HTMLVideoElement).pause();
            });

            el.muted = false;
            setPlaying(true);
          }}
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover z-10"
        />

        {/* MINIATURA OPTIMIZADA (Se oculta cuando el video da Play) */}
        {!playing && (
          <div className="absolute inset-0 h-full w-full z-20">
            <Image
              src={thumbnail}
              alt={`Miniatura de ${name}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={id <= 3} // Le da prioridad de carga a los primeros testimoniales del slider
              className="object-cover"
            />
          </div>
        )}

        {/* BOTÓN DE PLAY (Se oculta cuando el video da Play) */}
        {!playing && (
          <div className="absolute z-30 inset-0 flex items-center justify-center bg-black/20 transition-opacity duration-300 group-hover:bg-black/40">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-brand/50 bg-brand/15 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 md:h-12 md:w-12">
              {/* SVG de Play optimizado */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5 ml-0.5 text-brand md:w-6 md:h-6"
              >
                <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        )}

        {/* INFORMACIÓN DEL ALUMNO (Se muestra fija cuando está reproduciéndose) */}
        {playing && (
          <div className="pointer-events-none group-hover:hidden absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-2 pb-2 pt-8 sm:px-3 sm:pb-3 sm:pt-10 md:pt-12 z-30">
            <p className="text-[8px] font-medium tracking-[0.22em] uppercase text-brand sm:text-[9px] sm:tracking-[0.28em]">
              {technique}
            </p>
            <p className="text-[11px] font-semibold text-white sm:text-xs">
              {name}
            </p>
            <p className="text-[9px] text-white/60 sm:text-[10px]">{city}</p>
          </div>
        )}
      </div>
    </article>
  );
}