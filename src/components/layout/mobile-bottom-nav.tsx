"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  Home,
  Sparkles,
  Image as ImageIcon,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const MOBILE_TABS = [
  { href: "/", label: "Ana Sayfa", icon: Home, exact: true },
  { href: "/hizmetler", label: "Hizmetler", icon: Sparkles },
  { href: "/randevu", label: "Randevu Al", icon: CalendarCheck, featured: true },
  { href: "/galeri", label: "Galeri", icon: ImageIcon },
  { href: "/iletisim", label: "İletişim", icon: MapPin },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobil alt menü"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-md rounded-2xl border border-brand/20 bg-white/95 p-1.5 text-ink shadow-[0_14px_34px_rgba(145,72,98,0.22)] backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-5 items-end gap-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = tab.exact
            ? pathname === tab.href
            : pathname.startsWith(tab.href);

          if (tab.featured) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "-mt-4 flex flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-br from-brand to-brand-hover py-2.5 px-1 text-white shadow-[0_10px_24px_rgba(209,91,130,0.45)] ring-2 ring-white transition-all active:scale-95",
                  active && "ring-brand/35 brightness-105"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-[10px] font-bold leading-none truncate max-w-full">
                  {tab.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-xl py-2 px-1 transition-all active:scale-95",
                active
                  ? "bg-brand/12 text-brand font-semibold"
                  : "text-ink-secondary hover:bg-brand/8 hover:text-brand"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-[10px] font-semibold leading-none truncate max-w-full">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
