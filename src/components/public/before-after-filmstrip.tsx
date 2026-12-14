import React from "react";
import { Sparkles } from "lucide-react";

const BEFORE_AFTER_IMAGES = Array.from({ length: 13 }, (_, idx) => ({
  src: `/media/oncesi_sonrasi/gsp${idx + 1}.jpg`,
  alt: `Öncesi ve Sonrası Bakım Sonucu ${idx + 1}`,
}));

export function BeforeAfterFilmstrip() {
  const loopItems = [...BEFORE_AFTER_IMAGES, ...BEFORE_AFTER_IMAGES];

  return (
    <section
      aria-label="Öncesi ve Sonrası"
      className="w-full overflow-hidden bg-transparent py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-8 text-center space-y-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
          <Sparkles className="h-3 w-3" />
          Gerçek Sonuçlar
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Öncesi & Sonrası
        </h2>
        <p className="text-sm sm:text-base text-ink-secondary max-w-xl mx-auto">
          Uzman dokunuşlarıyla ortaya çıkan doğal ve zarif değişimleri inceleyin.
        </p>
      </div>

      <div
        className="w-full overflow-hidden py-3"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
        }}
      >
        <div className="animate-before-after flex w-max gap-6 pr-6">
          {loopItems.map((item, idx) => (
            <figure
              key={`${item.src}-${idx}`}
              className="group relative w-[280px] sm:w-[440px] lg:w-[520px] xl:w-[560px] shrink-0 bg-transparent transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className="relative aspect-[3/2] w-full overflow-hidden rounded-3xl"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 6%, #000 92%, transparent 100%), linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, #000 6%, #000 92%, transparent 100%), linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)",
                  maskComposite: "intersect",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="eager"
                  className="h-full w-full object-cover select-none transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between">
                <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold tracking-wide text-ink shadow-sm backdrop-blur-md">
                  Öncesi
                </span>
                <span className="rounded-full bg-brand px-3.5 py-1 text-xs font-bold tracking-wide text-white shadow-sm backdrop-blur-md">
                  Sonrası
                </span>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
