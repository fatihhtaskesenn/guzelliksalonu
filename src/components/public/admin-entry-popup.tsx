"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, X } from "lucide-react";

let hasShownAdminPopup = false;

export function AdminEntryPopup() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hasShownAdminPopup) return;

    const showTimer = setTimeout(() => {
      hasShownAdminPopup = true;
      setMounted(true);
      requestAnimationFrame(() => {
        setVisible(true);
      });
    }, 300);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 7300);

    const unmountTimer = setTimeout(() => {
      setMounted(false);
    }, 7800);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      className={`fixed right-4 bottom-24 md:bottom-6 z-50 max-w-[295px] transition-all duration-500 ease-out ${
        visible
          ? "opacity-100 translate-x-0"
          : "pointer-events-none opacity-0 translate-x-8"
      }`}
    >
      <Link
        href="/admin"
        className="group relative flex items-center gap-3 rounded-2xl border border-brand/25 bg-white/95 p-3.5 pr-9 text-left shadow-[0_18px_42px_-10px_rgba(184,74,106,0.28)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-[0_22px_48px_-10px_rgba(184,74,106,0.36)]"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
          <ShieldCheck className="h-5 w-5" />
        </span>

        <div className="min-w-0 space-y-0.5">
          <p className="text-xs font-bold text-ink leading-snug">
            Admin paneline gitmek ister misiniz?
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand">
            Panele Git
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>

        <button
          type="button"
          aria-label="Kapat"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setVisible(false);
          }}
          className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full text-ink-muted hover:bg-brand/10 hover:text-brand transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </Link>
    </div>
  );
}
