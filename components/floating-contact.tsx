"use client";

import { useEffect, useRef } from "react";

type PlusParticle = {
  kind: "plus";
  x: number;
  y: number;
  size: number;
  speed: number;
  phase: number;
  drift: number;
  opacity: number;
};

type PulseParticle = {
  kind: "pulse";
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
  drift: number;
  opacity: number;
};

type EcgParticle = {
  kind: "ecg";
  x: number;       // punto de inicio X (va de 0 a w)
  y: number;       // Y fija de la línea
  width: number;   // ancho del segmento
  speed: number;   // qué tan rápido avanza
  offset: number;  // offset de fase del dibujo
  opacity: number;
};

type Particle = PlusParticle | PulseParticle | EcgParticle;

// dibuja un símbolo "+" médico pequeño y limpio
function drawMedicalPlus(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  const arm = size;
  const thick = size * 0.38;

  ctx.beginPath();
  // barra horizontal
  ctx.roundRect(x - arm, y - thick / 2, arm * 2, thick, 2);
  ctx.fill();
  // barra vertical
  ctx.beginPath();
  ctx.roundRect(x - thick / 2, y - arm, thick, arm * 2, 2);
  ctx.fill();
}

// genera el Y de una señal ECG para un X normalizado [0,1] dentro de un ciclo
function ecgY(t: number, amp: number): number {
  const p = t % 1;
  if (p < 0.1) return 0;
  if (p < 0.13) return -amp * 0.15 * Math.sin(((p - 0.1) / 0.03) * Math.PI);
  if (p < 0.2) return 0;
  if (p < 0.22) return amp * 0.1 * ((p - 0.2) / 0.02);
  if (p < 0.24) return amp * 0.1 - amp * 1.0 * ((p - 0.22) / 0.02);
  if (p < 0.26) return -amp * 0.9 + amp * 0.95 * ((p - 0.24) / 0.02);
  if (p < 0.28) return amp * 0.05 - amp * 0.05 * ((p - 0.26) / 0.02);
  if (p < 0.38) return 0;
  if (p < 0.5) return -amp * 0.2 * Math.sin(((p - 0.38) / 0.12) * Math.PI);
  return 0;
}

export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const brandColor =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--color-brand")
        .trim() || "#FFB261";

    const createParticles = (w: number, h: number): Particle[] => {

      const pluses: PlusParticle[] = Array.from({ length: 50 }, () => ({
        kind: "plus",
        x: Math.random() * w,
        y: Math.random() * h,
        size: Math.random() * 4 + 3,      
        speed: Math.random() * 0.002 + 0.001,
        phase: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.04, 
        opacity: Math.random() * 0.07 + 0.04, // 4-11% — muy sutiles
      }));

      // pulsos de heartbeat
      const pulses: PulseParticle[] = Array.from({ length: 18 }, () => ({
        kind: "pulse",
        x: Math.random() * w,
        y: Math.random() * h,
        radius: Math.random() * 8 + 10,
        speed: Math.random() * 0.003 + 0.001,
        phase: Math.random() * Math.PI * 2,
        drift: (Math.random() - 0.5) * 0.03,
        opacity: Math.random() * 0.06 + 0.03, // 3-9%
      }));

     
      const ecgs: EcgParticle[] = Array.from({ length:30 }, (_, i) => ({
        kind: "ecg",
        x: Math.random() * w,
        y: (h / 6) * (i + 1) + (Math.random() - 0.5) * (h / 8),
        width: Math.random() * 220 + 260,
        speed: Math.random() * 0.3 + 0.15, 
        offset: Math.random() * 1000,
        opacity: Math.random() * 0.08 + 0.04,
      }));

      return [...pluses, ...pulses, ...ecgs];
    };

    let particles: Particle[] = [];
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = createParticles(canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      particles.forEach((p) => {
        ctx.save();
        ctx.strokeStyle = brandColor;
        ctx.fillStyle = brandColor;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        if (p.kind === "plus") {
          // movimiento muy suave — solo ±12px vertical
          const yOff = Math.sin(t * p.speed + p.phase) * 12;
          const xOff = Math.cos(t * p.speed * 0.6 + p.phase) * 6;
          const cx = ((p.x + xOff + p.drift * t) % w + w) % w;
          const cy = ((p.y + yOff) % h + h) % h;

          const breathe = 0.88 + Math.sin(t * p.speed * 2 + p.phase) * 0.12;
          ctx.globalAlpha = p.opacity * breathe;
          drawMedicalPlus(ctx, cx, cy, p.size * breathe);

        } else if (p.kind === "pulse") {
          // pulso de anillo — expande y se desvanece
          const pulse = (Math.sin(t * p.speed * 3 + p.phase) + 1) / 2; // 0-1
          const yOff = Math.sin(t * p.speed + p.phase) * 8;
          const cx = ((p.x + p.drift * t) % w + w) % w;
          const cy = ((p.y + yOff) % h + h) % h;
          const r = p.radius + pulse * 8;

          // anillo exterior que se desvanece al expandirse
          ctx.globalAlpha = p.opacity * (1 - pulse * 0.9);
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();

          // punto central fijo
          ctx.globalAlpha = p.opacity * 0.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 1.5, 0, Math.PI * 2);
          ctx.fill();

        } else {
          // ECG — avanza de izquierda a derecha y hace loop
          const CYCLE = 240; // px por ciclo
          const amp = 12;    // amplitud en px
          const startX = ((p.x + t * p.speed) % (w + p.width)) - p.width;
          const steps = Math.ceil(p.width);

          ctx.globalAlpha = p.opacity;
          ctx.lineWidth = 0.9;
          ctx.beginPath();

          for (let i = 0; i <= steps; i++) {
            const px = startX + i;
            const tNorm = (i + p.offset) / CYCLE;
            const py = p.y + ecgY(tNorm, amp);

            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // glow en el extremo derecho (cabeza de la línea)
          const headX = startX + steps;
          const headTNorm = (steps + p.offset) / CYCLE;
          const headY = p.y + ecgY(headTNorm, amp);

          const grd = ctx.createRadialGradient(headX, headY, 0, headX, headY, 5);
          grd.addColorStop(0, brandColor);
          grd.addColorStop(1, "transparent");
          ctx.globalAlpha = p.opacity * 1.5;
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(headX, headY, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      t++;
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      // z-[1] — detrás del contenido pero visible en secciones transparentes
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
    />
  );
}