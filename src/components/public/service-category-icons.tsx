import React from "react";

type IconProps = { className?: string };

/** LED light dome radiating rays */
export function LedTherapyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 16a10 10 0 0 1 20 0" />
      <path d="M9 16a7 7 0 0 1 14 0" />
      <path d="M16 19v4M11 19l-1.5 3.5M21 19l1.5 3.5" />
      <path d="M9 26c2.2 1.4 4.5 2 7 2s4.8-.6 7-2" />
    </svg>
  );
}

/** Serene face profile with skincare glow */
export function SkincareFaceIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 6c-4.5 0-8 3.6-8 8.5 0 5.5 3.6 10.5 8 10.5s8-5 8-10.5C24 9.6 20.5 6 16 6Z" />
      <path d="M12.5 14.5c.6.6 1.4.6 2 0M17.5 14.5c.6.6 1.4.6 2 0" />
      <path d="M14 19.5c1.2.8 2.8.8 4 0" />
      <path d="M25.5 6.5v3M24 8h3M6.5 21.5v2.5M5.25 22.75h2.5" />
    </svg>
  );
}

/** Manicured almond nail with cuticle & shine */
export function NailCareIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 28V15a6 6 0 0 1 12 0v13" />
      <path d="M12 14.5c0-3.8 1.8-6.5 4-6.5s4 2.7 4 6.5c0 2.8-1.5 4.5-4 4.5s-4-1.7-4-4.5Z" />
      <path d="M14.5 11.5c.3-.8.8-1.3 1.5-1.5" />
      <path d="M25 7v3M23.5 8.5h3" />
    </svg>
  );
}

/** Hydrafacial water drop & purifying bubbles */
export function HydrafacialIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 5.5C16 5.5 8.5 14 8.5 19.5a7.5 7.5 0 0 0 15 0C23.5 14 16 5.5 16 5.5Z" />
      <path d="M12.5 20a3.5 3.5 0 0 0 3.5 3.5" />
      <circle cx="24" cy="9" r="1.5" />
      <circle cx="8" cy="11" r="1" />
    </svg>
  );
}

/** Waxing spatula & silky smooth leg/skin curve */
export function WaxingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 23c3-4 6.5-5.5 11-5.5 3 0 5.5-1 7.5-3" />
      <path d="M12 15.5 21.5 6a2.4 2.4 0 0 1 3.4 3.4L15.4 18.9a2.4 2.4 0 0 1-3.4-3.4Z" />
      <path d="M7 26.5c4-1 8-1 12 0" />
    </svg>
  );
}

/** Sculpted lips for permanent lip blushing */
export function LipsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 16c3-3.2 6.2-4.5 8.5-3.2 1.2.7 1.9 1.2 2.5 1.2s1.3-.5 2.5-1.2C20.8 11.5 24 12.8 27 16" />
      <path d="M5 16c3.5 4.2 7 6 11 6s7.5-1.8 11-6" />
      <path d="M7 16.2c3 .8 6 1.1 9 1.1s6-.3 9-1.1" />
    </svg>
  );
}

/** Lipstick & makeup brush for professional makeup */
export function MakeupIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="8" y="16" width="7" height="10" rx="1.5" />
      <path d="M9.5 16V9.5L13.5 6.5V16" />
      <path d="M21 26V14" />
      <path d="M19 14h4l-.8-5.5a1.5 1.5 0 0 0-2.4 0L19 14Z" />
    </svg>
  );
}

/** Sculpted eyebrow arch & curved eyelashes */
export function BrowLashIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 12.5c3.5-3 8-4 13.5-2.5 2.5.7 4.5 1.7 6.5 3" />
      <path d="M7 18.5c2.8 3 6.2 4.2 9.5 4.2 3.3 0 6.5-1.2 9-4.2" />
      <path d="M10.5 21.5 9 24.5M14.5 22.7 14 26M18.5 22.7l.5 3.3M22.5 21.5 24 24.5" />
    </svg>
  );
}
