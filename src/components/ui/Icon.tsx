const PATHS = {
  construction: "M3 21h18M5 21V8l6-3v16M11 10h8v11M7.5 10.5h1M7.5 13.5h1M7.5 16.5h1M14 13.5h2M14 16.5h2",
  transparency: "M7 3h7l4 4v14H7zM14 3v4h4M9.5 13.5l2 2 4-4",
  heritage: "M2.5 10.5h19L19 8H5zM5.5 8l1.5-2.5h10L18.5 8M5 10.5V20h14v-9.5M3 20h18M10 20v-4h4v4M7.5 13h1.5M15 13h1.5",
  key: "M9 14a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12.2 12.2 20 20M17 17l2.2-2.2M14.8 14.8l2-2",
  video: "M3 6h13v12H3zM16 10l5-3v10l-5-3",
  family: "M8 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3.5 20v-3a4.5 4.5 0 0 1 9 0v3M17 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM14 20v-2.5a3 3 0 0 1 6 0V20",
  document: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 15.5h6M9 9h2",
  loan: "M3 9.5 12 4l9 5.5M4 10h16M5.5 10v7.5M10 10v7.5M14 10v7.5M18.5 10v7.5M3 20h18",
  signature: "M4 20c2-2 3.5-1 5 0s3 1 5-1M14.5 4.5l5 5L11 18l-5.5.5.5-5.5z",
  chat: "M20 15a2 2 0 0 1-2 2H8l-4 3.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2zM8 9h8M8 12.5h5",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21M12 3C9.5 5.5 8.2 8.5 8.2 12s1.3 6.5 3.8 9",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  mail: "M3 5.5h18v13H3zM3.5 6.5 12 13l8.5-6.5",
  phone: "M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z",
  mappin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  shield: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6zM9 12l2 2 4-4",
  layers: "M12 3 2.5 8 12 13l9.5-5zM2.5 12.5 12 17.5l9.5-5M2.5 16.5 12 21.5l9.5-5",
  ruler: "M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2",
  thermo: "M10 14.5V5a2 2 0 1 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v7",
  calendar: "M4 5.5h16V20H4zM4 10h16M8 3.5v4M16 3.5v4M8 14h2M14 14h2M8 17h2",
  handshake: "M3 11.5 6.5 8l3.5 1.5L13 8l4.5 1L21 11.5M6.5 8 3 11.5l6 6 1.5-1.5M17.5 9l3.5 2.5-6 6M10.5 16l2 2 1.5-1.5M13.5 17l1.5 1 1.5-1.5M10 9.5l3 3a1.5 1.5 0 0 0 2-2.2",
  land: "M3 18c3-2 6-2 9 0s6 2 9 0M3 14c3-2 6-2 9 0s6 2 9 0M12 10V3l5 2-5 2",
  check: "M5 12.5l4.5 4.5L19 7.5",
  download: "M12 4v11M7 10.5l5 5 5-5M4 20h16",
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20",
  home: "M3 11 12 4l9 7M5.5 9.5V20h13V9.5M10 20v-5h4v5",
  quality: "M12 3l2.4 1.8 3-.2.9 2.9 2.4 1.8-1 2.8 1 2.8-2.4 1.8-.9 2.9-3-.2L12 21l-2.4-1.8-3 .2-.9-2.9-2.4-1.8 1-2.8-1-2.8 2.4-1.8.9-2.9 3 .2zM9 12l2 2 4-4",
  seismic: "M2 12h3l2-5 3 10 3-14 3 13 2-4h4",
} as const;

export type IconName = keyof typeof PATHS;

/** Line icon set from the approved design system (24-unit grid). */
export function Icon({ name, size = 26, className }: { name: IconName; size?: number; className?: string }) {
  const sw = size <= 20 ? 1.7 : 1.4;
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Arrow({ size = 18 }: { size?: number }) {
  return (
    <svg className="ek-arrow" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Chevron({ size = 14, strokeWidth = 2, className = "ek-chev" }: { size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function CloseIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function WhatsAppGlyph({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M16 3a12.9 12.9 0 0 0-11.1 19.5L3 29l6.7-1.8A12.9 12.9 0 1 0 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1 1.1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}
