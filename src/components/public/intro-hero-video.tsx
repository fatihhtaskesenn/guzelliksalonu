"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  Home,
  Phone,
  Sparkles,
  Wifi,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/social-icons";

// Persists across client-side navigation; resets only on full page refresh
let hasIntroPlayed = false;

const HERO_SERVICE_SLIDES = [
  {
    src: "/media/gs_foto/gs1.jpg",
    service: "LED Işık Terapisi",
    tag: "Cilt Yenileme",
    summary: "Cildi canlandıran ve yenileyen profesyonel ışık bakımı",
    href: "/hizmetler/00000000-0000-4000-8000-000000000001",
  },
  {
    src: "/media/gs_foto/gs2.jpg",
    service: "Yüz Masajı & Cilt Bakımı",
    tag: "Lüks Bakım",
    summary: "Derin nemlendirme ve rahatlatıcı yüz terapisi",
    href: "/hizmetler/00000000-0000-4000-8000-000000000002",
  },
  {
    src: "/media/gs_foto/gs3.jpg",
    service: "Protez Tırnak & Kalıcı Oje",
    tag: "El & Tırnak",
    summary: "Uzun süre kalıcı, zarif ve bakımlı tırnak tasarımı",
    href: "/hizmetler/00000000-0000-4000-8000-000000000003",
  },
  {
    src: "/media/gs_foto/gs4.jpg",
    service: "Hydrafacial Cilt Bakımı",
    tag: "Derin Temizlik",
    summary: "Gözenekleri arındıran ve cilde ışıltı veren bakım",
    href: "/hizmetler/00000000-0000-4000-8000-000000000004",
  },
  {
    src: "/media/gs_foto/gs5.jpg",
    service: "Sir Ağda & Epilasyon",
    tag: "Pürüzsüz Cilt",
    summary: "Hijyenik ve konforlu pürüzsüzlük uygulaması",
    href: "/hizmetler/00000000-0000-4000-8000-000000000005",
  },
  {
    src: "/media/gs_foto/gs6.jpg",
    service: "Kalıcı Dudak Renklendirme",
    tag: "Kalıcı Makyaj",
    summary: "Doğal tonlarda canlı ve belirgin dudak görünümü",
    href: "/hizmetler/00000000-0000-4000-8000-000000000006",
  },
  {
    src: "/media/gs_foto/gs7.jpg",
    service: "Profesyonel Makyaj",
    tag: "Özel Gün",
    summary: "Davet ve özel günler için kalıcı, ışıltılı makyaj",
    href: "/hizmetler/00000000-0000-4000-8000-000000000007",
  },
  {
    src: "/media/gs_foto/gs8.jpg",
    service: "Kaş Tasarımı & Laminasyon",
    tag: "Kaş & Kirpik",
    summary: "Yüz hatlarına uyumlu doğal ve dolgun kaş şekillendirme",
    href: "/hizmetler/00000000-0000-4000-8000-000000000008",
  },
] as const;

const HERO_SALON_SLIDES = [
  {
    src: "/media/hakkimizda/gsd1.jpg",
    service: "Salonumuzdan Kareler",
    tag: "Mekan & Atmosfer",
    summary: "Sakin, ferah ve özenle tasarlanmış bakım alanlarımız",
    href: "/hakkimizda",
  },
  {
    src: "/media/hakkimizda/gsd2.jpg",
    service: "Konforlu Bekleme Alanı",
    tag: "Mekan & Atmosfer",
    summary: "Misafirlerimiz için sıcak ve zarif karşılama deneyimi",
    href: "/hakkimizda",
  },
  {
    src: "/media/hakkimizda/gsd3.jpg",
    service: "Özel Bakım Odaları",
    tag: "Mekan & Atmosfer",
    summary: "Hijyenik, sessiz ve kişiye özel uygulama odalarımız",
    href: "/hakkimizda",
  },
  {
    src: "/media/hakkimizda/gsd4.jpg",
    service: "Modern Ekipmanlar",
    tag: "Mekan & Atmosfer",
    summary: "En güncel teknoloji ve seçkin bakım ürünleriyle hizmet",
    href: "/hakkimizda",
  },
  {
    src: "/media/hakkimizda/gsd5.jpg",
    service: "Zarif Detaylar",
    tag: "Mekan & Atmosfer",
    summary: "Her köşesinde özen ve estetik barındıran salon dokusu",
    href: "/hakkimizda",
  },
  {
    src: "/media/hakkimizda/gsd6.jpg",
    service: "Güzellik Salonu",
    tag: "Mekan & Atmosfer",
    summary: "Kendinize zaman ayıracağınız huzurlu buluşma noktası",
    href: "/hakkimizda",
  },
] as const;

const ALL_PHONE_FEED_SLIDES = [...HERO_SERVICE_SLIDES, ...HERO_SALON_SLIDES];

type PhoneStage = "boot" | "follow" | "feed";

interface IntroHeroVideoProps {
  businessName?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  phone?: string;
}

function InstagramMiniIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokMiniIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
    </svg>
  );
}

function formatSocialHandle(url: string | undefined, fallback: string): string {
  if (!url) return fallback;
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    if (!segment) return fallback;
    return segment.startsWith("@") ? segment : `@${segment}`;
  } catch {
    return fallback;
  }
}

export function IntroHeroVideo({
  businessName = "Salon Stüdyo",
  instagramUrl,
  tiktokUrl,
  phone,
}: IntroHeroVideoProps) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastTapRef = useRef<number>(0);
  const [phoneStage, setPhoneStage] = useState<PhoneStage>(() =>
    hasIntroPlayed ? "feed" : "boot"
  );
  const [mobileIndex, setMobileIndex] = useState(0);

  const seekToLastFrame = (video: HTMLVideoElement) => {
    video.pause();
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.max(0, video.duration - 0.04);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Do not play video on mobile viewports
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      video.pause();
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.defaultPlaybackRate = 1.5;
    video.playbackRate = 1.5;

    if (hasIntroPlayed) {
      if (video.readyState >= 1) {
        seekToLastFrame(video);
      }
      return;
    }

    if (
      video.readyState >= 1 &&
      Number.isFinite(video.duration) &&
      video.duration > 1.5 &&
      video.currentTime < 0.7
    ) {
      video.currentTime = 0.7;
    }

    video.play().catch(() => {
      // Autoplay fallback if browser policy blocks playback
    });
  }, []);

  useEffect(() => {
    if (hasIntroPlayed) return;

    const followTimer = setTimeout(() => {
      setPhoneStage("follow");
    }, 900);

    const feedTimer = setTimeout(() => {
      setPhoneStage("feed");
    }, 3900);

    return () => {
      clearTimeout(followTimer);
      clearTimeout(feedTimer);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % HERO_SALON_SLIDES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultPlaybackRate = 1.5;
    video.playbackRate = 1.5;
    if (hasIntroPlayed) {
      seekToLastFrame(video);
      return;
    }
    if (
      Number.isFinite(video.duration) &&
      video.duration > 1.5 &&
      video.currentTime < 0.7
    ) {
      video.currentTime = 0.7;
    }
  };

  const handleEnded = () => {
    hasIntroPlayed = true;
    const video = videoRef.current;
    if (!video) return;
    seekToLastFrame(video);
  };

  const handleIntroClick = () => {
    const now = Date.now();
    if (now - lastTapRef.current <= 400) {
      lastTapRef.current = 0;
      router.push("/admin");
      return;
    }
    lastTapRef.current = now;
  };

  const loopSlides = [...ALL_PHONE_FEED_SLIDES, ...ALL_PHONE_FEED_SLIDES];
  const igHref = instagramUrl || "https://www.instagram.com/";
  const ttHref = tiktokUrl || "https://www.tiktok.com/";
  const displayPhone = phone?.trim() || "0505 5005 0505";
  const telHref = `tel:${displayPhone.replace(/\s+/g, "")}`;
  const waHref = `https://wa.me/${displayPhone.replace(/\D/g, "").replace(/^0/, "90")}`;

  return (
    <section
      aria-label="Salon Tanıtım"
      className="relative w-full overflow-x-clip bg-transparent"
    >
      {/* Mobile-only full-bleed embedded shop showcase + Güzellik Salonu logo (no video) */}
      <div
        onClick={handleIntroClick}
        className="md:hidden relative w-full h-[390px] sm:h-[450px] overflow-hidden"
      >
        {/* Embedded Full-Width Rotating Shop Photos with Soft Feathered Edges */}
        <div
          className="relative h-full w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 8%, #000 16%, #000 80%, rgba(0,0,0,0.25) 92%, transparent 100%), linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%)",
            WebkitMaskComposite: "source-in",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 8%, #000 16%, #000 80%, rgba(0,0,0,0.25) 92%, transparent 100%), linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%)",
            maskComposite: "intersect",
          }}
        >
          {HERO_SALON_SLIDES.map((slide, idx) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.service}
              loading="eager"
              className={`absolute inset-0 h-full w-full object-cover select-none transition-all ease-out ${
                idx === mobileIndex
                  ? "opacity-100 scale-105 duration-[3200ms]"
                  : "opacity-0 scale-100 duration-1000"
              }`}
            />
          ))}

          {/* Soft rose-blush atmospheric overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#fdeef4]/90 via-[#fdeef4]/25 to-[#fdeef4]/35" />
        </div>
      </div>

      {/* Desktop-only hero video */}
      <div
        className="hidden md:block relative w-full"
        onClick={handleIntroClick}
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.08) 7%, rgba(0,0,0,0.28) 14%, rgba(0,0,0,0.62) 22%, rgba(0,0,0,0.9) 29%, #000 35%, #000 65%, rgba(0,0,0,0.88) 72%, rgba(0,0,0,0.58) 80%, rgba(0,0,0,0.24) 88%, rgba(0,0,0,0.06) 94%, transparent 100%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 4%, #000 11%, #000 89%, rgba(0,0,0,0.4) 96%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.08) 7%, rgba(0,0,0,0.28) 14%, rgba(0,0,0,0.62) 22%, rgba(0,0,0,0.9) 29%, #000 35%, #000 65%, rgba(0,0,0,0.88) 72%, rgba(0,0,0,0.58) 80%, rgba(0,0,0,0.24) 88%, rgba(0,0,0,0.06) 94%, transparent 100%), linear-gradient(to right, transparent 0%, rgba(0,0,0,0.4) 4%, #000 11%, #000 89%, rgba(0,0,0,0.4) 96%, transparent 100%)",
          maskComposite: "intersect",
        }}
      >
        <video
          ref={videoRef}
          src="/media/guzelliksalonuintro.mp4"
          autoPlay={!hasIntroPlayed}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={(e) => {
            e.currentTarget.playbackRate = 1.5;
          }}
          onEnded={handleEnded}
          className="block w-full min-h-[600px] lg:min-h-[650px] xl:min-h-[690px] max-h-[86vh] object-cover object-center mix-blend-multiply select-none"
        />
      </div>

      {/* Desktop-only sleek black smartphone mockup on the left side */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="hidden md:flex md:absolute md:inset-y-0 md:left-[10%] lg:left-[12%] xl:left-[13.5%] md:z-10 md:w-auto items-center justify-center"
      >
        <div className="relative w-[245px] sm:w-[270px] lg:w-[295px] xl:w-[310px] rounded-[2.65rem] md:rounded-[2.95rem] bg-[#141418] p-[7px] md:p-[8px] shadow-[0_24px_55px_-12px_rgba(20,10,15,0.38)] md:shadow-[0_30px_65px_-12px_rgba(20,10,15,0.45)] ring-1 ring-white/15 transition-transform duration-500 ease-out md:[transform:perspective(1100px)_rotateY(9deg)_rotateZ(-3.5deg)] md:hover:[transform:perspective(1100px)_rotateY(3deg)_rotateZ(-1deg)]">
          {/* Side hardware buttons */}
          <span
            aria-hidden="true"
            className="absolute -left-[2.5px] top-24 h-7 w-[2.5px] rounded-l-sm bg-[#2b2b33]"
          />
          <span
            aria-hidden="true"
            className="absolute -left-[2.5px] top-36 h-10 w-[2.5px] rounded-l-sm bg-[#2b2b33]"
          />
          <span
            aria-hidden="true"
            className="absolute -right-[2.5px] top-28 h-11 w-[2.5px] rounded-r-sm bg-[#2b2b33]"
          />

          {/* Phone Screen */}
          <div className="relative flex flex-col h-[465px] sm:h-[540px] lg:h-[605px] xl:h-[640px] w-full overflow-hidden rounded-[2.2rem] md:rounded-[2.45rem] bg-[#fff9fb]">
            {/* Realistic iOS Status Bar + Dynamic Island */}
            <div
              aria-hidden="true"
              className="relative z-30 flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold text-ink/85 shrink-0"
            >
              <span>14:15</span>
              <div className="absolute left-1/2 top-2 flex h-4.5 w-18 -translate-x-1/2 items-center justify-end rounded-full bg-black/95 pr-1.5 ring-1 ring-white/10">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1f2937] ring-1 ring-white/15" />
              </div>
              <div className="flex items-center gap-1.5">
                <Wifi className="h-3 w-3" />
                <span className="inline-flex h-2.5 w-4.5 items-center rounded-[3px] border border-ink/50 p-[1px]">
                  <span className="h-full w-3 rounded-[1px] bg-ink/80" />
                </span>
              </div>
            </div>

            {/* Stage 1: Quick Boot / Güzellik Salonu Logo Loading Screen */}
            <div
              aria-hidden={phoneStage !== "boot"}
              className={`absolute inset-0 z-20 flex flex-col items-center justify-center bg-gradient-to-b from-[#fff7fa] via-[#fdeef4] to-[#fadce7] px-6 text-center transition-all duration-500 ease-out ${
                phoneStage === "boot"
                  ? "opacity-100 scale-100"
                  : "pointer-events-none opacity-0 scale-105"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/guzelliksalonu-logo.png"
                alt="Güzellik Salonu"
                className="w-44 sm:w-48 h-auto object-contain mix-blend-multiply select-none"
              />
              <div className="mt-5 h-1 w-28 overflow-hidden rounded-full bg-brand/15">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-brand/60 via-brand to-brand/60" />
              </div>
              <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-brand/75">
                Yükleniyor
              </span>
            </div>

            {/* Stage 2: "Bizi Takip Et" Glamorous Social & Phone Screen (3 seconds) */}
            <div
              aria-hidden={phoneStage !== "follow"}
              className={`absolute inset-0 z-10 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff7fa] via-[#fde8f0] to-[#f8cfe0] px-4.5 text-center transition-all duration-700 ease-out ${
                phoneStage === "follow"
                  ? "opacity-100 translate-y-0"
                  : "pointer-events-none opacity-0 -translate-y-3"
              }`}
            >
              {/* Soft ambient glow orbs */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-brand/20 blur-2xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-[#f094b4]/25 blur-2xl"
              />

              <div className="relative z-10 flex flex-col items-center w-full">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 bg-white/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand shadow-xs backdrop-blur-sm">
                  <Sparkles className="h-3 w-3" />
                  {businessName === "Salon Stüdyo" ? "Güzellik Salonu" : businessName}
                </span>

                <h2 className="mt-3 font-display text-[26px] font-bold leading-tight text-ink">
                  Bizi Takip Et
                </h2>
                <p className="mt-1 text-xs font-medium text-ink-secondary">
                  Güzellik dünyamıza hemen katılın
                </p>

                <div className="mt-5 w-full space-y-3">
                  <a
                    href={igHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2.5 rounded-2xl border border-white/90 bg-white/95 px-3.5 py-3 text-left shadow-[0_10px_24px_rgba(184,74,106,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#DD2A7B]/45 hover:shadow-[0_12px_28px_rgba(221,42,123,0.22)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white shadow-md">
                        <InstagramMiniIcon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#bc1888]/80">
                          Instagram
                        </p>
                        <p className="text-sm font-extrabold text-ink truncate">
                          {formatSocialHandle(instagramUrl, "@guzelliksalonu")}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-brand/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#DD2A7B]" />
                  </a>

                  <a
                    href={ttHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2.5 rounded-2xl border border-white/90 bg-white/95 px-3.5 py-3 text-left shadow-[0_10px_24px_rgba(184,74,106,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/35 hover:shadow-[0_12px_28px_rgba(45,24,32,0.16)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#141418] text-white shadow-[2.5px_2.5px_0_rgba(254,44,85,0.65),-1.5px_-1.5px_0_rgba(37,244,238,0.65)]">
                        <TikTokMiniIcon className="h-5.5 w-5.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                          TikTok
                        </p>
                        <p className="text-sm font-extrabold text-ink truncate">
                          {formatSocialHandle(tiktokUrl, "@guzelliksalonu")}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-brand/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </a>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2.5 rounded-2xl border border-[#25D366]/35 bg-gradient-to-r from-[#1fa855] to-[#168c44] px-3.5 py-3 text-left text-white shadow-[0_10px_24px_rgba(37,211,102,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(37,211,102,0.38)]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1fa855] shadow-sm">
                        <WhatsAppIcon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/90">
                          WhatsApp
                        </p>
                        <p className="text-sm font-extrabold tracking-wide text-white truncate">
                          {displayPhone}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4.5 w-4.5 shrink-0 text-white/90 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Stage 3: Realistic Mobile App Feed Flowing Top-to-Bottom */}
            <div
              className={`flex-1 flex flex-col min-h-0 transition-opacity duration-700 ease-out ${
                phoneStage === "feed" ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Chic Atelier Header */}
              <div className="flex items-center justify-center gap-3 border-b border-brand/10 bg-white/75 px-4 py-2.5 backdrop-blur-sm shrink-0">
                <span className="h-[1px] w-6 bg-brand/30" />
                <h3 className="font-display text-sm font-bold tracking-[0.06em] text-ink">
                  Hizmetlerimiz
                </h3>
                <span className="h-[1px] w-6 bg-brand/30" />
              </div>

              {/* Scrolling Arched Lookbook Feed */}
              <div
                className="flex-1 overflow-hidden bg-gradient-to-b from-[#fff9fb] via-[#fdf2f6] to-[#fae8ef]"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 6%, #000 94%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 6%, #000 94%, transparent 100%)",
                }}
              >
                <div className="animate-phone-feed flex flex-col gap-5 px-4 py-4">
                  {loopSlides.map((slide, idx) => {
                    const num = String((idx % ALL_PHONE_FEED_SLIDES.length) + 1).padStart(2, "0");
                    return (
                      <Link
                        key={`${slide.src}-${idx}`}
                        href={slide.href}
                        className="group shrink-0 flex flex-col items-center rounded-t-[999px] rounded-b-[22px] border border-[#d69aa8]/35 bg-white/90 p-2.5 pb-4 text-center shadow-[0_14px_30px_-10px_rgba(145,72,98,0.16)] transition-all duration-300 hover:border-brand/45 hover:shadow-[0_18px_36px_-10px_rgba(145,72,98,0.24)]"
                      >
                        {/* Arched Mirror Photo */}
                        <div className="relative w-full aspect-[4/3.6] overflow-hidden rounded-t-[999px] rounded-b-[14px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={slide.src}
                            alt={slide.service}
                            loading="eager"
                            className="h-full w-full object-cover select-none transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2d1820]/20 via-transparent to-transparent" />
                          <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-white/85 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.22em] text-ink/80 backdrop-blur-sm">
                            {num}
                          </span>
                        </div>

                        {/* Clean Editorial Typography Below Arch */}
                        <div className="mt-3 px-2">
                          <p className="text-[9.5px] font-semibold uppercase tracking-[0.26em] text-brand/85">
                            {slide.tag}
                          </p>
                          <p className="mt-1 font-display text-[15px] font-bold leading-snug text-ink">
                            {slide.service}
                          </p>
                          <span className="mx-auto my-2 block h-[1px] w-8 bg-brand/30 transition-all duration-300 group-hover:w-12 group-hover:bg-brand/60" />
                          <p className="text-[11px] italic leading-relaxed text-ink-secondary line-clamp-2">
                            {slide.summary}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Bottom App Navigation Bar */}
              <div className="flex items-center justify-around border-t border-brand/12 bg-white/95 px-3 pt-2 pb-4 shrink-0">
                <button
                  type="button"
                  onClick={() => setPhoneStage("feed")}
                  aria-label="Ana Sayfa - Hizmetler"
                  title="Hizmetler"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/12 text-brand transition-colors cursor-pointer"
                >
                  <Home className="h-4 w-4" />
                </button>
                <a
                  href={igHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-[#DD2A7B]/10 hover:text-[#DD2A7B] transition-colors"
                >
                  <InstagramMiniIcon className="h-4 w-4" />
                </a>
                <a
                  href={ttHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  title="TikTok"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-ink/8 hover:text-ink transition-colors"
                >
                  <TikTokMiniIcon className="h-4 w-4" />
                </a>
                <a
                  href={telHref}
                  aria-label="Telefon"
                  title={displayPhone}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted hover:bg-brand/10 hover:text-brand transition-colors"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Home Indicator */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-1.5 left-1/2 z-30 h-1 w-20 -translate-x-1/2 rounded-full transition-colors duration-500 ${
                phoneStage === "boot" ? "bg-white/30" : "bg-black/25"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
