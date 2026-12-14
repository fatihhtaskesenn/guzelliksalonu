import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Heart, ShieldCheck, Sparkles, Users } from "lucide-react";
import { getActiveBarbers, getBusinessSettings } from "@/lib/data/public";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "Defne Karahan ve Miray Özdemir'in ortak hayaliyle doğan güzellik salonumuzun hikayesi, uzman ekibimiz ve bakım anlayışımız.",
};

export default async function AboutPage() {
  const [{ settings }, specialists] = await Promise.all([
    getBusinessSettings(),
    getActiveBarbers(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 space-y-14">
      {/* Intro & Shopfront Facade Hero */}
      <div className="grid gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            <Sparkles className="h-3 w-3" />
            Hikayemiz
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink leading-tight">
            {settings.about_title}
          </h1>
          <p className="text-base text-ink-secondary leading-relaxed">
            Bu kapıdan içeri adım attığınız ilk anda yalnızca bir bakım seansına
            değil; kendinize ayırdığınız en dingin, en özenli zamana adım
            atarsınız.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-brand/20 bg-white/85 p-2 shadow-[0_24px_54px_-14px_rgba(184,74,106,0.24)] backdrop-blur-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/media/hakkimizda/gsd1.jpg"
              alt="Güzellik Salonu Ön Cephe"
              className="aspect-[16/10] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>

      {/* Inspiring Founders Story: Defne Karahan & Miray Özdemir */}
      <Card className="overflow-hidden border-brand/20 bg-gradient-to-br from-[#fff9fb] via-white to-[#fdeef4]">
        <CardContent className="p-7 sm:p-10 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
              İki Kadının Ortak Tutkusu
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Defne Karahan ve Miray Özdemir ile Başlayan Yolculuk
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Her şey yıllar önce aynı hayali paylaşan iki kadının yollarının
              kesişmesiyle başladı. <strong className="text-ink">Defne Karahan</strong>,
              uzun yıllar edindiği klinik cilt bakımı ve medikal estetik
              tecrübesini her zaman bilimin ve hijyenin zarafetle buluştuğu bir
              alana dönüştürmek istiyordu. <strong className="text-ink">Miray Özdemir</strong>{" "}
              ise kalıcı güzelliğin aceleye getirilmeyen bir sanat olduğuna
              inanıyor; kadınların kendilerini evlerindeki kadar huzurlu ve
              özel hissedecekleri bir sığınak tasarlamayı hayal ediyordu.
            </p>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Defne&apos;nin titiz uzmanlığı ile Miray&apos;ın estetik vizyonu
              birleştiğinde, yalnızca güzellik uygulamalarının yapıldığı bir
              merkez değil; her kadının kendi doğal ışıltısını yeniden
              keşfettiği sıcak bir buluşma noktası doğdu.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand/15 bg-white/90 p-5 space-y-2 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/12 font-display text-lg font-bold text-brand">
                  D
                </span>
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    Defne Karahan
                  </p>
                  <p className="text-xs font-medium text-brand">
                    Kurucu Ortak & Cilt Bakım Direktörü
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm italic text-ink-secondary leading-relaxed">
                &ldquo;Gerçek bakım, cildi değiştirmek değil; ona hak ettiği
                özeni ve sağlığı geri kazandırmaktır.&rdquo;
              </p>
            </div>

            <div className="rounded-2xl border border-brand/15 bg-white/90 p-5 space-y-2 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/12 font-display text-lg font-bold text-brand">
                  M
                </span>
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    Miray Özdemir
                  </p>
                  <p className="text-xs font-medium text-brand">
                    Kurucu Ortak & Estetik Tasarım Direktörü
                  </p>
                </div>
              </div>
              <p className="text-xs sm:text-sm italic text-ink-secondary leading-relaxed">
                &ldquo;Her kadının içinde parlamayı bekleyen özgün bir imza
                vardır; biz sadece onu zarafetle ortaya çıkarıyoruz.&rdquo;
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pillars */}
      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <CardContent className="p-6 space-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/12 text-brand">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Maksimum Hijyen
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Tüm cilt, tırnak ve bakım uygulamalarımızda tek kullanımlık veya
              medikal düzeyde sterilize edilmiş ekipmanlar kullanılır.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/12 text-brand">
              <Heart className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Kişiye Özel Yaklaşım
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Her misafirimizin cilt yapısını, beklentisini ve tarzını analiz
              ederek en doğal ve kalıcı sonuçları hedefleriz.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/12 text-brand">
              <Users className="h-5 w-5" />
            </span>
            <h2 className="font-display text-xl font-bold text-ink">
              Uzman Kadro
            </h2>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Alanında deneyimli estetisyen ve güzellik uzmanlarımızla güncel
              teknikleri huzurlu bir salon atmosferinde sunuyoruz.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Team Section */}
      {specialists.length > 0 && (
        <div className="space-y-5">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              Ekibimiz
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Uzmanlarımızla Tanışın
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {specialists.map((person) => (
              <Card key={person.id}>
                <CardContent className="p-5 flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/12 font-display text-lg font-bold text-brand">
                    {person.name.trim().charAt(0).toLocaleUpperCase("tr-TR")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold text-ink truncate">
                      {person.name}
                    </p>
                    <p className="text-xs text-ink-muted truncate">
                      {person.title}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* CTA */}
      <Card className="bg-muted/60">
        <CardContent className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-ink">
              Kendinize Zaman Ayırın
            </h2>
            <p className="text-sm text-ink-secondary">
              Hizmetlerimizi inceleyip dilediğiniz uzmanla saniyeler içinde
              randevu oluşturabilirsiniz.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/randevu">
              <Button size="lg">
                <CalendarCheck className="h-4 w-4" />
                Randevu Al
              </Button>
            </Link>
            <Link href="/hizmetler">
              <Button variant="outline" size="lg">
                Hizmetlerimiz
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
