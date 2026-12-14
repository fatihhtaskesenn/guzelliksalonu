import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { getActiveServices } from "@/lib/data/public";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDuration, formatPrice } from "@/lib/utils/format";
import { getStoragePublicUrl } from "@/lib/supabase/config";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hizmetler & Fiyatlar",
  description:
    "Cilt bakımı, Hydrafacial, protez tırnak, kalıcı makyaj, kaş tasarımı ve profesyonel bakım hizmetlerimiz.",
};

export default async function ServicesPage() {
  const services = await getActiveServices();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl space-y-3 mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Bakım & Güzellik Menüsü
        </p>
        <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
          Hizmetlerimiz & Fiyatlar
        </h1>
        <p className="text-base text-ink-secondary">
          Tüm cilt, el-ayak, kaş ve makyaj uygulamalarımızda en yüksek hijyen
          standartları, steril ekipmanlar ve dermatolojik olarak seçilmiş
          ürünler kullanılır.
        </p>
      </div>

      {services.length === 0 ? (
        <Card>
          <CardContent className="py-14 text-center text-sm text-ink-secondary">
            Şu anda listelenecek aktif hizmet bulunmuyor.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => {
            const imgUrl = getStoragePublicUrl(service.image_path);
            return (
              <Link
                key={service.id}
                href={`/hizmetler/${service.id}`}
                className="group block h-full"
              >
                <Card className="h-full overflow-hidden flex flex-col justify-between transition-all duration-200 group-hover:-translate-y-1 group-hover:border-brand/40 group-hover:shadow-[0_14px_34px_rgba(184,74,106,0.14)]">
                  {imgUrl && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-muted border-b border-border-subtle">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgUrl}
                        alt={service.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardContent className="p-6 flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-brand transition-colors">
                          {service.name}
                        </h2>
                        <span className="shrink-0 text-lg font-bold text-ink">
                          {formatPrice(service.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-border-subtle pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                        <Clock className="h-4 w-4 text-accent" />
                        Yaklaşık {formatDuration(service.duration_minutes)}
                      </span>
                      <Button size="sm" variant="outline">
                        Detaylı Bilgi
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
