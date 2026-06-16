type GridPatternBgProps = {
  className?: string;
  fixed?: boolean;
};

export function GridPatternBg({
  className = "",
  fixed = false,
}: GridPatternBgProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none bg-size-[60px_60px] bg-[linear-gradient(var(--color-brand)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand)_1px,transparent_1px)] opacity-[0.002] ${fixed ? "fixed inset-0 " : "absolute inset-0"} ${className}`}
    />
  );
}
