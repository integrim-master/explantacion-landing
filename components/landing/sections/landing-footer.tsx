import { Button } from "@/components/ui/button";
import { FOOTER_CENTERS, FOOTER_SOCIALS } from "@/constants/explan.contants";

export function LandingFooter() {
  return (
    <footer id="contacto" className="relative border-t border-white/8 py-14 md:py-20 px-6 md:px-14 bg-surface/40 overflow-hidden">
      <div className="absolute inset-0 bg-bg/80" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-8">
          <div className="lg:col-span-3 space-y-3">
            <p className="font-serif text-xl md:text-2xl text-foreground leading-tight tracking-wide">
              Dr. Alan González
            </p>
            <p className="text-[10px] tracking-[0.45em] uppercase text-brand font-medium">
              Plastic Surgery
            </p>
            <div className="pt-3">
               <a
                  href="https://api.whatsapp.com/send?phone=573188889992&text=Hola%2C%20quisiera%20obtener%20mas%20informaci%C3%B3n%20sobre%20la%20explanaci%C3%B3n."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="lg">
                    Agendar cita →
                  </Button>
                </a>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-5">
            <h4 className="text-[10px] tracking-[0.35em] uppercase text-brand font-semibold">
              Centros
            </h4>
            <ul className="space-y-4">
              {FOOTER_CENTERS.map((center) => (
                <li key={center.city} className="space-y-1">
                  <p className="text-sm font-semibold text-foreground tracking-wide">
                    {center.city}
                  </p>
                  <p className="text-sm text-foreground/55 leading-relaxed max-w-md">
                    {center.address}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 space-y-5">
            <h4 className="text-[10px] tracking-[0.35em] uppercase text-brand font-semibold">
              Nuestras redes
            </h4>
            <div className="flex flex-wrap gap-3">
              {FOOTER_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center size-10 rounded-full border border-border text-foreground/60 hover:text-brand hover:border-brand/40 hover:bg-brand/5 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-foreground/40">
          <p className="tracking-[0.2em] uppercase">
            © {new Date().getFullYear()} Dr. Alan González · Todos los derechos reservados
          </p>
          <p className="tracking-[0.25em] uppercase text-foreground/30">Colombia</p>
        </div>
      </div>
    </footer>
  );
}
