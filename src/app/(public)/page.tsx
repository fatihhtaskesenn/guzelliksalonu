import Link from "next/link";
import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BrowLashIcon,
  HydrafacialIcon,
  LedTherapyIcon,
  LipsIcon,
  MakeupIcon,
  NailCareIcon,
  SkincareFaceIcon,
  WaxingIcon,
} from "@/components/public/service-category-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IntroHeroVideo } from "@/components/public/intro-hero-video";
import { GalleryFilmstrip } from "@/components/public/gallery-filmstrip";
import { BeforeAfterFilmstrip } from "@/components/public/before-after-filmstrip";
import { FloralFrame } from "@/components/public/floral-frame";
import {
  getBusinessSettings,
  getVisibleGalleryImages,
} from "@/lib/data/public";
import { DAY_LABELS_TR, DAY_ORDER } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ settings }, gallery] = await Promise.all([
    getBusinessSettings(),
    getVisibleGalleryImages(),
  ]);

  return (
    <div>
      {/* Full-width Intro Video directly under Navbar */}
      <IntroHeroVideo
        businessName={settings.business_name}
        instagramUrl={settings.instagram}
        tiktokUrl={settings.tiktok}
        phone={settings.phone}
      />

      {/* Hero Headline & Primary CTA */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-14 sm:px-6 md:pt-8 md:pb-16 space-y-10">
          <div className="mx-auto max-w-3xl text-center space-y-4 sm:space-y-5">
            <h1 className="font-[family-name:var(--font-script)] italic py-1.5 text-5xl font-semibold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl bg-gradient-to-r from-[#9e2b56] via-[#f472b6] to-[#be185d] bg-clip-text text-transparent drop-shadow-[0_4px_22px_rgba(244,114,182,0.45)]">
              {settings.hero_title}
            </h1>
            <p className="text-sm sm:text-lg text-ink-secondary max-w-2xl mx-auto">
              {settings.hero_subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link href="/iletisim">
                <Button size="lg">
                  <Phone className="h-4 w-4" />
                  Bize Ulaşın
                </Button>
              </Link>
              <Link href="/hizmetler">
                <Button variant="outline" size="lg">
                  Hizmetleri İncele
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm text-ink-secondary">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>Steril Ekipman</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-accent" />
                <span>Özenli & Dakik Hizmet</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <span>Kişiye Özel Bakım</span>
              </div>
            </div>

          </div>

          {/* All 8 Service Category Cards (Minimal 4x2 on mobile, 1x8 row on desktop) */}
          <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 sm:gap-3 pt-2 lg:-mx-8 xl:-mx-12">
            {[
              { label: "LED Terapi", icon: LedTherapyIcon, id: "00000000-0000-4000-8000-000000000001" },
              { label: "Cilt Bakımı", icon: SkincareFaceIcon, id: "00000000-0000-4000-8000-000000000002" },
              { label: "Protez Tırnak", icon: NailCareIcon, id: "00000000-0000-4000-8000-000000000003" },
              { label: "Hydrafacial", icon: HydrafacialIcon, id: "00000000-0000-4000-8000-000000000004" },
              { label: "Sir Ağda", icon: WaxingIcon, id: "00000000-0000-4000-8000-000000000005" },
              { label: "Kalıcı Dudak", icon: LipsIcon, id: "00000000-0000-4000-8000-000000000006" },
              { label: "Profesyonel Makyaj", icon: MakeupIcon, id: "00000000-0000-4000-8000-000000000007" },
              { label: "Kaş & Kirpik", icon: BrowLashIcon, id: "00000000-0000-4000-8000-000000000008" },
            ].map(({ label, icon: Icon, id }) => (
              <Link
                key={label}
                href={`/hizmetler/${id}`}
                className="group flex flex-col items-center justify-center gap-1.5 lg:gap-3 rounded-2xl lg:rounded-3xl border border-brand/15 bg-white/90 px-1.5 py-2.5 sm:px-2.5 sm:py-3.5 lg:py-5 text-center shadow-[0_4px_14px_rgba(184,74,106,0.08)] lg:shadow-[0_8px_22px_rgba(184,74,106,0.09)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand/40 hover:bg-white hover:shadow-[0_14px_28px_rgba(184,74,106,0.16)]"
              >
                <span className="flex h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 items-center justify-center rounded-xl lg:rounded-2xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-9 lg:w-9" />
                </span>
                <span className="text-[10px] sm:text-xs lg:text-[12.5px] font-semibold lg:font-bold leading-tight text-ink group-hover:text-brand transition-colors">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Slow Showcase Strip (Above Neredeyiz) */}
      <BeforeAfterFilmstrip />

      {/* Location Section (Makeup Vanity Box) */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6 md:pb-16">
          <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-end justify-between gap-2 px-1">
                <div className="space-y-0.5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight">
                    Neredeyiz?
                  </h2>
                  <p className="text-sm text-ink-secondary">
                    {settings.address || "Gaziantep Merkez"}
                  </p>
                </div>
                {settings.maps_url && (
                  <a
                    href={settings.maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    Yol Tarifi Al →
                  </a>
                )}
              </div>

              {/* Floral Frame for Location Map */}
              <FloralFrame>
                <iframe
                  src={
                    settings.maps_url &&
                    (settings.maps_url.includes("output=embed") ||
                      settings.maps_url.includes("/maps/embed"))
                      ? settings.maps_url
                      : "https://maps.google.com/maps?q=Gaziantep%20Merkez&z=13&iwloc=near&output=embed"
                  }
                  title={`${settings.business_name} Konumu`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full w-full border-0 min-h-[280px] sm:min-h-[360px]"
                  allowFullScreen
                />
              </FloralFrame>
          </div>
        </div>
      </section>

      {/* Infinite Gallery Filmstrip */}
      <GalleryFilmstrip images={gallery} />

      {/* Hours, Location & CTA */}
      <section className="bg-transparent">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardContent className="p-7 space-y-5">
                <div className="flex items-center gap-2 text-accent">
                  <Clock className="h-5 w-5" />
                  <h2 className="font-display text-2xl font-bold text-ink">
                    Çalışma Saatleri
                  </h2>
                </div>
                <ul className="divide-y divide-border-subtle text-sm">
                  {DAY_ORDER.map((dayKey) => {
                    const day = settings.working_hours[dayKey];
                    return (
                      <li
                        key={dayKey}
                        className="flex items-center justify-between py-2.5"
                      >
                        <span className="text-ink-secondary">
                          {DAY_LABELS_TR[dayKey]}
                        </span>
                        <span className="font-medium text-ink">
                          {day?.is_open
                            ? `${day.open} – ${day.close}`
                            : "Kapalı"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>

            <Card className="flex flex-col justify-between">
              <CardContent className="p-7 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-accent">
                    <MapPin className="h-5 w-5" />
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Konum & İletişim
                    </h2>
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {settings.address}
                  </p>
                </div>

                <div className="space-y-3 text-sm">
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 text-ink hover:text-accent transition-colors"
                  >
                    <Phone className="h-4 w-4 text-accent" />
                    <span>{settings.phone}</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link href="/iletisim">
                    <Button size="lg">
                      <Phone className="h-4 w-4" />
                      İletişime Geç
                    </Button>
                  </Link>
                  {settings.maps_url && (
                    <a
                      href={settings.maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="lg">
                        Haritada Aç
                      </Button>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
