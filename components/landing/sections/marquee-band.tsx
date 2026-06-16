import { MARQUEE_ITEMS } from "@/constants/techniques";

export function MarqueeBand() {
  return (
    <div className="relative overflow-hidden py-4 bg-brand backdrop-blur-sm">
      <div className="relative z-10">
        <div className="marquee-inner flex gap-12 w-max">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-12 shrink-0">
              {MARQUEE_ITEMS.map((t) => (
                <span
                  key={`${i}-${t}`}
                  className="text-foreground text-xs tracking-[0.35em] uppercase font-light whitespace-nowrap"
                >
                  {t} <span className="text-white mx-4">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
