"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  CalendarCheck,
  Home,
  Heart,
  Sparkles,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { cn } from "@/lib/utils/cn";

interface HeaderProps {
  businessName: string;
  logoPath?: string | null;
  instagramUrl?: string;
  tiktokUrl?: string;
  whatsapp?: string;
}

const NAV_LINKS = [
  { href: "/", label: "Ana Sayfa", icon: Home },
  { href: "/hizmetler", label: "Hizmetler", icon: Sparkles },
  { href: "/galeri", label: "Galeri", icon: ImageIcon },
  { href: "/iletisim", label: "İletişim", icon: MapPin },
  { href: "/hakkimizda", label: "Hakkımızda", icon: Heart },
];

export function PublicHeader({
  businessName,
  instagramUrl,
  tiktokUrl,
  whatsapp,
}: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const igHref = instagramUrl || "https://www.instagram.com/";
  const tiktokHref = tiktokUrl || "https://www.tiktok.com/";
  const waDigits = (whatsapp || "9050550050505").replace(/\D/g, "");
  const waHref = `https://wa.me/${waDigits}`;

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        aria-label={businessName}
        className="relative z-40 bg-transparent"
      >
      <div className="mx-auto flex min-h-20 md:h-20 max-w-7xl items-center justify-between gap-4 px-4 py-2 md:py-0 sm:px-8">
        {/* Spacer to keep centered nav balanced on desktop */}
        <div className="hidden md:block flex-1" aria-hidden="true" />

        {/* Transparent Delicate Nav */}
        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-6 lg:gap-8 bg-transparent"
        >
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-1.5 py-2 text-[14px] tracking-wide transition-colors whitespace-nowrap",
                  active
                    ? "text-brand font-semibold after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-5 after:-translate-x-1/2 after:rounded-full after:bg-brand/75"
                    : "text-ink-secondary/80 font-medium hover:text-brand"
                )}
              >
                <Icon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 transition-colors",
                    active ? "text-brand" : "text-ink-muted/80"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Transparent Social & CTA */}
        <div className="hidden md:flex md:flex-1 shrink-0 items-center justify-end gap-1.5">
          <a
            href={igHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-ink-secondary/80 hover:bg-[#DD2A7B]/10 hover:text-[#DD2A7B] transition-all"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={tiktokHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            title="TikTok"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-ink-secondary/80 hover:bg-ink/8 hover:text-ink transition-all"
          >
            <TikTokIcon className="h-4 w-4" />
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-transparent text-ink-secondary/80 hover:bg-[#25D366]/10 hover:text-[#16a34a] transition-all"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <Link
            href="/randevu"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand px-4.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(209,91,130,0.28)] hover:bg-brand-hover transition-all whitespace-nowrap"
          >
            <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Randevu Al</span>
          </Link>
        </div>

        <div className="flex w-full items-center justify-between gap-2 md:hidden">
          <div className="flex items-center gap-1 shrink-0">
            <a
              href={igHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand/20 bg-transparent text-ink-secondary hover:border-[#DD2A7B]/50 hover:text-[#DD2A7B] transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={tiktokHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand/20 bg-transparent text-ink-secondary hover:border-ink/40 hover:text-ink transition-colors"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand/20 bg-transparent text-ink-secondary hover:border-[#25D366]/55 hover:text-[#16a34a] transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>

          <Link
            href="/"
            aria-label={businessName}
            className="flex items-center justify-center min-w-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/guzelliksalonu-logo.png"
              alt={businessName}
              className="h-16 sm:h-[72px] w-auto object-contain mix-blend-multiply select-none"
            />
          </Link>

          <Link
            href="/randevu"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand px-3.5 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(209,91,130,0.28)] hover:bg-brand-hover transition-all whitespace-nowrap"
          >
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>Randevu Al</span>
          </Link>
        </div>
      </div>

      </header>

      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobil menü"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label={businessName}
              className="font-display text-lg font-bold text-ink"
            >
              {businessName}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Menüyü kapat"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-surface text-ink shadow-xs cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobil menü linkleri"
            className="flex flex-col items-center justify-center gap-5 my-auto"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "font-display text-3xl font-semibold tracking-tight transition-colors py-1",
                    active
                      ? "text-ink underline underline-offset-8 decoration-accent decoration-2"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 border-t border-border-subtle pt-5">
            <Link
              href="/iletisim"
              onClick={() => setMobileOpen(false)}
              className="block"
            >
              <Button size="lg" className="w-full h-12 text-base font-semibold">
                <MapPin className="h-4 w-4" />
                Bize Ulaşın
              </Button>
            </Link>
            <div className="grid grid-cols-3 gap-2">
              <a
                href={igHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-md border border-border-subtle bg-surface py-2.5 text-xs font-medium text-ink hover:border-border-strong transition-colors"
              >
                <InstagramIcon className="h-4 w-4 text-accent" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3 w-3 text-ink-muted" />
              </a>
              <a
                href={tiktokHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-md border border-border-subtle bg-surface py-2.5 text-xs font-medium text-ink hover:border-border-strong transition-colors"
              >
                <TikTokIcon className="h-4 w-4 text-accent" />
                <span>TikTok</span>
                <ArrowUpRight className="h-3 w-3 text-ink-muted" />
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-md border border-border-subtle bg-surface py-2.5 text-xs font-medium text-ink hover:border-border-strong transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4 text-accent" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3 w-3 text-ink-muted" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
