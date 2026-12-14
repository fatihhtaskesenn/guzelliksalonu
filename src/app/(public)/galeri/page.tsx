import type { Metadata } from "next";
import Link from "next/link";
import { getVisibleGalleryImages } from "@/lib/data/public";
import { GalleryGrid } from "@/components/public/gallery-grid";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import type { GalleryImage } from "@/types/database";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Güzellik salonumuzdan öncesi-sonrası uygulamalar ve seçkin kareler.",
};

const BEFORE_AFTER_GALLERY: GalleryImage[] = Array.from(
  { length: 13 },
  (_, idx) => ({
    id: `before-after-${idx + 1}`,
    title: `Öncesi & Sonrası ${idx + 1}`,
    alt_text: `Güzellik Salonu Öncesi ve Sonrası Uygulama ${idx + 1}`,
    caption: `Öncesi & Sonrası • Uygulama ${idx + 1}`,
    category: "oncesi_sonrasi",
    storage_path: `/media/oncesi_sonrasi/gsp${idx + 1}.jpg`,
    sort_order: idx + 1,
    is_visible: true,
    created_at: "",
  })
);

export default async function GalleryPage() {
  const images = await getVisibleGalleryImages();
  const galleryImages = [...images, ...BEFORE_AFTER_GALLERY];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 space-y-14">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Vitrin & Öncesi - Sonrası
        </p>
        <h1 className="font-display text-4xl font-bold text-ink sm:text-5xl">
          Galeri
        </h1>
        <p className="text-base text-ink-secondary">
          Salonumuzda gerçekleştirdiğimiz uygulamalardan gerçek öncesi ve
          sonrası sonuçları inceleyebilirsiniz.
        </p>
      </div>

      <GalleryGrid images={galleryImages} />

      <Card className="bg-muted/60">
        <CardContent className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-ink">
              Işıltınızı Birlikte Ortaya Çıkaralım
            </h2>
            <p className="text-sm text-ink-secondary">
              Size özel bakım planı ve randevu için hemen online randevu
              oluşturabilirsiniz.
            </p>
          </div>
          <Link href="/randevu">
            <Button size="lg">
              Randevu Al
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
