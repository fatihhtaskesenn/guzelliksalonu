import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import {
  getActiveBarbers,
  getActiveServices,
  getBusinessSettings,
  getSpecialClosedDates,
} from "@/lib/data/public";
import { getAvailableSlotsAction } from "@/app/actions/public";
import { BookingFlow } from "@/components/appointment/booking-flow";
import { addDaysToDateString, getTodayInTimezone } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Online Randevu Al",
  description:
    "Hizmetinizi, gününüzü ve saatinizi seçerek saniyeler içinde online randevu oluşturun.",
};

export default async function RandevuPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service: requestedServiceId } = await searchParams;
  const [services, barbers, { settings }, closedDates] = await Promise.all([
    getActiveServices(),
    getActiveBarbers(),
    getBusinessSettings(),
    getSpecialClosedDates(),
  ]);

  const { dateStr: todayStr } = getTodayInTimezone(settings.timezone);
  const initialDate = settings.allow_same_day
    ? todayStr
    : addDaysToDateString(todayStr, 1);

  const initialServiceId =
    services.find((s) => s.id === requestedServiceId)?.id ??
    services[0]?.id ??
    "";

  const { timeline, closedReason } = initialServiceId
    ? await getAvailableSlotsAction({
        serviceId: initialServiceId,
        dateStr: initialDate,
      })
    : { timeline: [], closedReason: null };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
      <div className="text-center space-y-2.5 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
          <Sparkles className="h-3 w-3" />
          Online Randevu
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-ink">
          Randevunuzu Oluşturun
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary">
          Önce almak istediğiniz hizmeti, ardından uygun günü ve saati seçerek
          randevunuzu kolayca tamamlayın.
        </p>
      </div>

      <BookingFlow
        services={services}
        barbers={barbers}
        settings={settings}
        closedDates={closedDates}
        initialServiceId={requestedServiceId}
        initialDate={initialDate}
        initialTimeline={timeline}
        initialClosedReason={closedReason}
      />
    </div>
  );
}
