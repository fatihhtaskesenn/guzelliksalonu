import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getActiveServices, getBusinessSettings } from "@/lib/data/public";
import { getServiceDetailContent } from "@/lib/data/service-details";
import { getStoragePublicUrl } from "@/lib/supabase/config";
import { formatDuration, formatPrice } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const services = await getActiveServices();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return { title: "Hizmet Bulunamadı" };
  }

  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [services, { settings }] = await Promise.all([
    getActiveServices(),
    getBusinessSettings(),
  ]);

  const service = services.find((s) => s.id === id);
  if (!service) {
    notFound();
  }

  const detail = getServiceDetailContent(service.name, service.description);
  const imgUrl = getStoragePublicUrl(service.image_path);
  const otherServices = services.filter((s) => s.id !== service.id).slice(0, 3);
  const waDigits = (settings.whatsapp || "9050550050505").replace(/\D/g, "");
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Merhaba, "${service.name}" hizmeti hakkında detaylı bilgi ve randevu almak istiyorum.`
  )}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 space-y-12">
      {/* Back Link */}
      <div>
        <Link
          href="/hizmetler"
          className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/75 px-4 py-2 text-xs font-semibold text-ink-secondary backdrop-blur-sm transition-colors hover:border-brand/45 hover:text-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Tüm Hizmetlere Dön
        </Link>
      </div>

      {/* Hero Detail Card */}
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        {imgUrl && (
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-brand/15 bg-white/80 p-2 shadow-[0_20px_50px_-14px_rgba(145,72,98,0.2)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imgUrl}
                alt={service.name}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        )}

        <div className={`${imgUrl ? "lg:col-span-6" : "lg:col-span-12"} space-y-5`}>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
              <Sparkles className="h-3 w-3" />
              {detail.subtitle}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
              {service.name}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-2xl border border-brand/20 bg-white/85 px-4 py-2 text-lg font-bold text-brand shadow-xs">
              {formatPrice(service.price)}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-2xl border border-border-subtle bg-white/75 px-4 py-2 text-sm font-medium text-ink-secondary">
              <Clock className="h-4 w-4 text-brand" />
              Yaklaşık {formatDuration(service.duration_minutes)}
            </span>
          </div>

          <p className="text-base leading-relaxed text-ink-secondary">
            {detail.overview}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={`/randevu?service=${service.id}`}>
              <Button size="lg">
                <Sparkles className="h-4 w-4" />
                Hemen Randevu Al
              </Button>
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg">
                <Phone className="h-4 w-4" />
                WhatsApp ile Sor
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Benefits & Steps */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">
              Öne Çıkan Faydalar
            </h2>
            <ul className="space-y-3">
              {detail.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">
              Uygulama Aşamaları
            </h2>
            <ol className="space-y-3">
              {detail.steps.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-ink-secondary leading-relaxed"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/12 text-xs font-bold text-brand">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      {/* Aftercare Note */}
      <Card>
        <CardContent className="p-6 flex items-start gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div className="space-y-1">
            <h3 className="font-display text-lg font-semibold text-ink">
              Uygulama Sonrası Bakım & Öneriler
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              {detail.aftercare}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Other Services */}
      {otherServices.length > 0 && (
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-ink">
              Diğer Hizmetlerimiz
            </h2>
            <Link
              href="/hizmetler"
              className="text-sm font-semibold text-brand hover:underline"
            >
              Tümünü Gör →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {otherServices.map((item) => (
              <Link key={item.id} href={`/hizmetler/${item.id}`} className="group">
                <Card className="h-full transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-brand/40">
                  <CardContent className="p-5 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-ink group-hover:text-brand transition-colors">
                        {item.name}
                      </h3>
                      <span className="shrink-0 text-sm font-bold text-brand">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary line-clamp-2">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
