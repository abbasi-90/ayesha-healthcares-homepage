import type { ReactNode } from "react";

export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg className={`arrow ${className}`} width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
    <path d="M1 7h15M10.5 1.5 16 7l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Concentric pulsing rings (zoom/fade loop) with a line glyph in the centre */
function PulseIcon({ color, children, size = 120 }: { color: string; children: ReactNode; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden>
      <circle className="ring-loop" cx="60" cy="60" r="56" stroke={color} strokeOpacity=".35" strokeWidth="1.5" />
      <circle className="ring-loop" style={{ animationDelay: "0.8s" }} cx="60" cy="60" r="46" stroke={color} strokeOpacity=".5" strokeWidth="1.5" />
      <circle className="ring-loop" style={{ animationDelay: "1.6s" }} cx="60" cy="60" r="36" stroke={color} strokeOpacity=".7" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="30" fill={color} fillOpacity=".1" />
      <g stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

/** house inside a heart-shaped outline – echoes the logo mark */
export const CareIcon = ({ color = "#14868a" }: { color?: string }) => (
  <PulseIcon color={color}>
    <path d="M60 78s-16-9.5-16-21c0-6 4.4-10 9.4-10 3 0 5.4 1.5 6.6 3.6C61.2 48.5 63.6 47 66.6 47 71.600 47 76 51 76 57c0 11.500-16 21-16 21Z" />
    <path d="M54 59l6-5 6 5v7h-12v-7Z" strokeWidth="2.4" />
  </PulseIcon>
);

export const ReferralIcon = ({ color = "#427136" }: { color?: string }) => (
  <PulseIcon color={color}>
    <path d="M47 44h20l8 8v24H47V44Z" />
    <path d="M67 44v8h8" />
    <path d="M54 62h14M54 69h10" strokeWidth="2.4" />
  </PulseIcon>
);

export const PhoneIcon = ({ color = "#182954" }: { color?: string }) => (
  <PulseIcon color={color}>
    <path d="M49 45h8l3 9-5 3c2 4 5 7 9 9l3-5 9 3v8c0 2-1.500 3.500-4 3.500C58 75 45 62 45 49c0-2.500 1.500-4 4-4Z" />
  </PulseIcon>
);

/** Five pulsing bubbles – decorative */
export const Bubbles = ({ className = "", color = "#fff" }: { className?: string; color?: string }) => (
  <svg className={className} viewBox="0 0 200 200" fill="none" aria-hidden>
    {[
      [40, 150, 18, 0],
      [95, 105, 30, 0.5],
      [150, 50, 14, 1],
      [150, 150, 22, 1.5],
      [60, 50, 10, 2],
    ].map(([x, y, r, d], i) => (
      <circle key={i} className="bubble" style={{ animationDelay: `${d}s` }} cx={x} cy={y} r={r} fill={color} fillOpacity={0.14} />
    ))}
  </svg>
);

export const Facebook = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M13.5 22v-8h2.7l.5-3.3h-3.2V8.600c0-.9.4-1.700 1.800-1.700h1.500V4.100S15.100 3.900 14 3.900c-2.500 0-4.200 1.500-4.200 4.200v2.600H7v3.300h2.800v8h3.700Z" />
  </svg>
);

export const MapPin = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 21s7-5.800 7-11a7 7 0 1 0-14 0c0 5.200 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.500" />
  </svg>
);
export const Mail = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const Phone = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const Clock = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const Globe = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18" />
  </svg>
);
