/* ==================================================================
   LOGO (Dubbelman Dental)
   ------------------------------------------------------------------
   <Mark className="size-10" />    two overlapping tooth outlines
   <Logo tone="dark" />            "Du" + a sage b + a slate b + "elman"

   From the brand kit: the double b of the name, drawn as two teeth
   that overlap, one sage and one slate.
   ================================================================== */

export const TOOTH =
  "M30 28 C30 16 44 12 52 18 C56 21 64 21 68 18 C76 12 90 16 90 28 C90 44 84 54 82 70 C80 86 78 104 70 104 C62 104 64 80 60 80 C56 80 58 104 50 104 C42 104 40 86 38 70 C36 54 30 44 30 28 Z";

export function Mark({ className = "", line = "var(--accent)", diag = "var(--brand)", heavy = false }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  const w = heavy ? 8 : 6;
  return (
    <svg viewBox="8 14 116 98" className={className} aria-hidden="true">
      <g transform="translate(-14 6) scale(.86)">
        <path d={TOOTH} fill="none" stroke={diag} strokeWidth={w} strokeLinejoin="round" />
      </g>
      <g transform="translate(30 10) scale(.86)">
        <path d={TOOTH} fill="none" stroke={line} strokeWidth={w} strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--foreground)" : "#ffffff";
  return (
    <span className={`f-head inline-flex items-baseline font-medium tracking-[-0.02em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Dubbelman Dental</span>
      <span aria-hidden="true">
        Du<span style={{ color: tone === "dark" ? "var(--brand)" : "#a9cdb4" }}>b</span>
        <span style={{ color: tone === "dark" ? "var(--accent)" : "#ffffff" }}>b</span>elman
      </span>
    </span>
  );
}
