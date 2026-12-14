import React from "react";

function FloralCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Delicate stem & leaves */}
      <path
        d="M14 98C16 64 34 34 72 18"
        stroke="#c97a92"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />
      <path
        d="M28 68C16 62 12 52 16 44C24 46 32 54 28 68Z"
        fill="#eab8c8"
        fillOpacity="0.65"
        stroke="#c97a92"
        strokeWidth="1.1"
      />
      <path
        d="M52 36C48 22 56 14 66 14C66 24 60 32 52 36Z"
        fill="#eab8c8"
        fillOpacity="0.65"
        stroke="#c97a92"
        strokeWidth="1.1"
      />
      <path
        d="M34 52C44 52 54 46 56 38C48 38 38 44 34 52Z"
        fill="#f5d5e0"
        fillOpacity="0.8"
        stroke="#c97a92"
        strokeWidth="1.1"
      />

      {/* Main 5-petal blossom */}
      <g transform="translate(30, 30)">
        <circle cx="0" cy="-11" r="7.5" fill="#f9dce7" stroke="#d15b82" strokeWidth="1.1" />
        <circle cx="10.5" cy="-3.5" r="7.5" fill="#fdeef4" stroke="#d15b82" strokeWidth="1.1" />
        <circle cx="6.5" cy="9" r="7.5" fill="#f9dce7" stroke="#d15b82" strokeWidth="1.1" />
        <circle cx="-6.5" cy="9" r="7.5" fill="#fdeef4" stroke="#d15b82" strokeWidth="1.1" />
        <circle cx="-10.5" cy="-3.5" r="7.5" fill="#f9dce7" stroke="#d15b82" strokeWidth="1.1" />
        <circle cx="0" cy="0" r="4.5" fill="#d15b82" fillOpacity="0.85" />
        <circle cx="0" cy="0" r="2" fill="#fff7fa" />
      </g>

      {/* Secondary small blossom */}
      <g transform="translate(76, 18) scale(0.62)">
        <circle cx="0" cy="-10" r="7" fill="#fdeef4" stroke="#d15b82" strokeWidth="1.2" />
        <circle cx="9.5" cy="-3" r="7" fill="#f9dce7" stroke="#d15b82" strokeWidth="1.2" />
        <circle cx="6" cy="8.5" r="7" fill="#fdeef4" stroke="#d15b82" strokeWidth="1.2" />
        <circle cx="-6" cy="8.5" r="7" fill="#f9dce7" stroke="#d15b82" strokeWidth="1.2" />
        <circle cx="-9.5" cy="-3" r="7" fill="#fdeef4" stroke="#d15b82" strokeWidth="1.2" />
        <circle cx="0" cy="0" r="4" fill="#c88a65" />
      </g>

      {/* Tiny accent buds */}
      <circle cx="18" cy="82" r="3" fill="#d15b82" fillOpacity="0.45" />
      <circle cx="92" cy="14" r="2.5" fill="#c88a65" fillOpacity="0.55" />
    </svg>
  );
}

export function FloralFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative rounded-[2rem] border border-brand/25 bg-gradient-to-br from-[#fff9fb] via-[#fdeef4] to-[#f8dce7] p-3 sm:p-5 shadow-[0_24px_56px_-14px_rgba(184,74,106,0.22)]">
      {/* 4 Botanical Floral Corners */}
      <FloralCorner className="pointer-events-none absolute -left-2 -top-2 z-20 h-20 w-20 sm:h-24 sm:w-24" />
      <FloralCorner className="pointer-events-none absolute -right-2 -top-2 z-20 h-20 w-20 sm:h-24 sm:w-24 -scale-x-100" />
      <FloralCorner className="pointer-events-none absolute -left-2 -bottom-2 z-20 h-20 w-20 sm:h-24 sm:w-24 -scale-y-100" />
      <FloralCorner className="pointer-events-none absolute -right-2 -bottom-2 z-20 h-20 w-20 sm:h-24 sm:w-24 -scale-x-100 -scale-y-100" />

      {/* Inner Framed Content */}
      <div className="relative z-10 overflow-hidden rounded-[1.4rem] border border-brand/20 bg-surface shadow-inner">
        {children}
      </div>
    </div>
  );
}
