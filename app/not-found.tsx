import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-bg text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 scale-105 bg-[url('/alangonzalez_cx.png')] bg-cover bg-center"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/80 via-bg/90 to-bg"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--color-brand) 25%, transparent) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center px-6 py-16 text-center">
        <Image
          src="/logo.png"
          alt="Dr. Alan González"
          width={56}
          height={56}
          className="mb-8 opacity-90"
        />

        <p className="text-brand text-[10px] font-medium tracking-[0.45em] uppercase">
          Error 404
        </p>

        <h1 className="mt-4 font-serif text-[clamp(3rem,12vw,5.5rem)] font-bold leading-none text-foreground">
          404
        </h1>

        <h2 className="mt-4 font-serif text-[clamp(1.5rem,4vw,2rem)] leading-tight">
          Página <span className="text-brand">no encontrada</span>
        </h2>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/60">
          La ruta que buscas no existe o fue movida. Puedes volver al inicio y
          explorar las técnicas del Dr. Alan González.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link href="/">
            <Button variant="primary" size="lg">
              Volver al inicio
            </Button>
          </Link>
         
        </div>
      </div>
    </main>
  );
}
