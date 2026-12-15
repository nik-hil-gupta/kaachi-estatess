/** Decorative line motifs from the design (ridge / prayer flags / lattice). Purely presentational. */
export function Deco({ kind = "ridge", color = "#8A6A43", opacity = 0.5 }: { kind?: "ridge" | "flags" | "lattice"; color?: string; opacity?: number }) {
  return (
    <span aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", color, opacity, pointerEvents: "none" }}>
      {kind === "ridge" ? (
        <svg viewBox="0 0 600 120" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", width: "100%", height: "100%" }}>
          <path d="M0 104 L60 74 L96 88 L150 40 L198 72 L246 22 L300 68 L340 52 L392 86 L452 36 L500 70 L548 54 L600 80" />
          <path d="M0 116 L80 96 L140 104 L210 84 L280 100 L360 88 L430 104 L520 90 L600 102" opacity=".55" />
          <path d="M240 30 L246 22 L252 30" opacity=".8" />
        </svg>
      ) : kind === "flags" ? (
        <svg viewBox="0 0 600 90" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" style={{ display: "block", width: "100%", height: "100%" }}>
          <path d="M0 12 C150 52 300 62 600 22" />
          <path d="M40 24 l6 26 l18 -4 l-6 -24z M100 36 l4 26 l18 -2 l-4 -26z M160 44 l3 26 l18 -1 l-3 -26z M220 49 l2 26 l18 0 l-2 -26z M280 52 l1 26 l18 0 l-1 -26z M340 51 l0 26 l18 -1 l0 -26z M400 48 l-1 26 l18 -2 l1 -26z M460 42 l-2 26 l18 -3 l2 -25z M520 34 l-4 26 l18 -4 l4 -25z" />
        </svg>
      ) : (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ display: "block", width: "100%", height: "100%" }}>
          <rect x="1" y="1" width="118" height="118" rx="10" />
          <path d="M1 31h118M1 60h118M1 89h118M31 1v118M60 1v118M89 1v118" />
          <path d="M31 31 L60 60 L89 31 M31 89 L60 60 L89 89" opacity=".6" />
        </svg>
      )}
    </span>
  );
}
