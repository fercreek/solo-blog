// ────────────────────────────────────────────────────────────────
// SYSTEM TOKENS — single source of truth for the "Solo Leveling System"
// visual language across fercontreras.com. Import these, never hardcode.
// Docs + rollout status: /DESIGN.md
// ────────────────────────────────────────────────────────────────

export const sys = {
  color: {
    bgDeep: '#041d19',          // page void
    panel: 'rgba(4, 45, 33, 0.72)', // glass panel fill
    panelSolid: '#042d21',
    cyan: '#91d2a8',            // System core
    cyanBright: '#bdedac',      // highlight / text-on-dark
    cyanDeep: '#65b594',        // pressed / depth
    shadow: '#6D5DD3',          // monarch shadow accent
    amber: '#bdedac',           // (all-blue) mvp / secondary → cyan bright (kept name for compat)
    text: '#fbfff8',            // primary text (never pure white)
    muted: '#c0d7ca',           // secondary text
    line: 'rgba(145, 210, 168, 0.32)', // default border
  },
  // border bevel size for the "System window" cut
  bevel: '14px',
  bevelSm: '6px',
  font: {
    mono: "'JetBrains Mono', 'Fira Code', monospace",
    heading: "'Archivo', -apple-system, sans-serif",
    body: "'Inter', -apple-system, sans-serif",
  },
  motion: {
    feedback: '180ms',
    ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  glow: {
    soft: '0 0 14px rgba(145, 210, 168, 0.28)',
    mid: '0 0 22px rgba(145, 210, 168, 0.45)',
    strong: '0 0 30px rgba(145, 210, 168, 0.7)',
    amber: '0 0 16px rgba(145, 210, 168, 0.5)',
  },
  // reusable clip-path window cut (bevel top-left + bottom-right)
  windowClip: (b = '14px') =>
    `polygon(${b} 0, 100% 0, 100% calc(100% - ${b}), calc(100% - ${b}) 100%, 0 100%, 0 ${b})`,
};

export default sys;
