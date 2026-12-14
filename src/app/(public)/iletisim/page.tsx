import type { Metadata } from "next";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Heart,
  ArrowRight,
} from "lucide-react";
import {
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/ui/social-icons";
import { getBusinessSettings } from "@/lib/data/public";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/public/contact-form";
import { FloralFrame } from "@/components/public/floral-frame";
import { DAY_LABELS_TR, DAY_ORDER } from "@/lib/utils/format";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Adres, telefon, çalışma saatleri ve iletişim formu.",
};

export default async function ContactPage() {
  const { settings } = await getBusinessSettings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl space-y-3 mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Bize Ulaşın
        </p>
        <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
          İletişim
        </h1>
        <p className="text-base text-ink-secondary">
          Sorularınız, özel talepleriniz veya yol tarifi için bizimle doğrudan
          iletişime geçebilirsiniz.
        </p>
        <div className="pt-2 md:hidden">
          <Link
            href="/hakkimizda"
            className="inline-flex w-full items-center justify-between gap-3 rounded-2xl border border-brand/25 bg-white/85 px-4 py-3.5 text-left shadow-[0_8px_22px_rgba(184,74,106,0.1)] backdrop-blur-sm transition-all active:scale-[0.98] hover:border-brand/45"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand">
                <Heart className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">Biz Kimiz?</p>
                <p className="text-[11px] text-ink-muted">
                  Kurucu hikayemiz ve salonumuz hakkında
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-brand shrink-0" />
          </Link>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <Card>
            <CardContent className="p-6 space-y-5">
              <h2 className="font-display text-2xl font-semibold text-ink">
                İşletme Bilgileri
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-ink">Adres</p>
                    <p className="text-ink-secondary">{settings.address}</p>
                    {settings.maps_url && (
                      <a
                        href={settings.maps_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        Google Maps&apos;te Aç
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-ink">Telefon</p>
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                      className="text-ink-secondary hover:text-ink"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                {settings.whatsapp && (
                  <div className="flex items-start gap-3">
                    <WhatsAppIcon className="h-5 w-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-ink">WhatsApp</p>
                      <a
                        href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-secondary hover:text-ink"
                      >
                        WhatsApp ile Mesaj Gönder
                      </a>
                    </div>
                  </div>
                )}

                {settings.instagram && (
                  <div className="flex items-start gap-3">
                    <InstagramIcon className="h-5 w-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-ink">Instagram</p>
                      <a
                        href={settings.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-secondary hover:text-ink"
                      >
                        Profili Ziyaret Et
                      </a>
                    </div>
                  </div>
                )}

                {settings.tiktok && (
                  <div className="flex items-start gap-3">
                    <TikTokIcon className="h-5 w-5 shrink-0 mt-0.5 text-ink" />
                    <div>
                      <p className="font-medium text-ink">TikTok</p>
                      <a
                        href={settings.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-secondary hover:text-ink"
                      >
                        Profili Ziyaret Et
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-accent" />
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Çalışma Saatleri
                </h2>
              </div>
              <ul className="divide-y divide-border-subtle text-sm">
                {DAY_ORDER.map((dayKey) => {
                  const day = settings.working_hours[dayKey];
                  return (
                    <li
                      key={dayKey}
                      className="flex items-center justify-between py-2"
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
        </div>

        <div className="lg:col-span-6">
          <Card>
            <CardContent className="p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Mesaj Gönderin
                </h2>
                <p className="mt-1 text-sm text-ink-secondary">
                  Formu doldurun, mesajınız doğrudan yönetim panelimize iletilsin.
                </p>
              </div>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-brand" />
            <h2 className="font-display text-2xl font-bold text-ink">
              Salon Konumu — {settings.address || "Gaziantep Merkez"}
            </h2>
          </div>
          {settings.maps_url && (
            <a
              href={settings.maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
            >
              Yol Tarifi Al
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        <FloralFrame>
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full bg-muted flex items-center justify-center">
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
              className="block h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </FloralFrame>
      </div>
    </div>
  );
}
