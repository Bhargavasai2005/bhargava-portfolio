interface TechBackgroundProps {
  variant?: "hero" | "section" | "subtle";
  className?: string;
}

export function TechBackground({
  variant = "section",
  className = "",
}: TechBackgroundProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className={`absolute inset-0 ${
          variant === "hero"
            ? "bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,oklch(0.55_0.18_264/0.18),transparent_60%),radial-gradient(ellipse_50%_40%_at_90%_20%,oklch(0.55_0.14_290/0.12),transparent_50%),radial-gradient(ellipse_40%_30%_at_10%_60%,oklch(0.5_0.12_220/0.1),transparent_50%)]"
            : variant === "subtle"
              ? "bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,oklch(0.55_0.16_264/0.06),transparent_70%)]"
              : "bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,oklch(0.55_0.16_264/0.08),transparent_70%)]"
        }`}
      />

      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage: `
            linear-gradient(to right, oklch(0.55 0.16 264 / 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, oklch(0.55 0.16 264 / 0.08) 1px, transparent 1px)
          `,
          backgroundSize: variant === "hero" ? "48px 48px" : "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 80%)",
        }}
      />

      {variant === "hero" && (
        <>
          <div className="absolute top-1/4 right-1/4 size-72 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 size-96 rounded-full bg-violet-500/5 blur-3xl" />
        </>
      )}
    </div>
  );
}
