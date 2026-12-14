import fs from "fs";
import os from "os";
import path from "path";
import { FALLBACK_GALLERY, FALLBACK_SERVICES } from "@/lib/data/defaults";
import {
  addDaysToDateString,
  getTodayInTimezone,
  minutesToTime,
  timeToMinutes,
} from "@/lib/utils/format";
import type {
  Appointment,
  AppointmentStatus,
  Barber,
  BookedSlot,
  GalleryCategory,
  GalleryImage,
  KasaEntry,
  KasaEntryType,
  PaymentMethod,
} from "@/types/database";

const STORE_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), "berber-dev-data")
  : path.join(process.cwd(), ".dev-data");
const STORE_FILE = path.join(STORE_DIR, "appointments.json");
const REELS_FILE = path.join(STORE_DIR, "reels.json");
const GALLERY_FILE = path.join(STORE_DIR, "gallery.json");
const BARBERS_FILE = path.join(STORE_DIR, "barbers.json");
const KASA_FILE = path.join(STORE_DIR, "kasa.json");

function buildSimulatedAppointments(): Appointment[] {
  const { dateStr: today } = getTodayInTimezone("Europe/Istanbul");
  const d = (offset: number) => addDaysToDateString(today, offset);
  const now = new Date().toISOString();

  const staff = [
    { id: "barber-elif", name: "Elif Yılmaz" },
    { id: "barber-zeynep", name: "Zeynep Kaya" },
    { id: "barber-selin", name: "Selin Demir" },
    { id: "barber-merve", name: "Merve Aydın" },
  ];

  const rows: Array<{
    offset: number;
    time: string;
    svcIdx: number;
    staffIdx: number;
    customer: string;
    phone: string;
    status: AppointmentStatus;
    pay: PaymentMethod | null;
    note?: string;
  }> = [
    // Today (packed realistic schedule)
    { offset: 0, time: "09:30", svcIdx: 3, staffIdx: 0, customer: "Ayşe Aksoy", phone: "05324112233", status: "completed", pay: "card" },
    { offset: 0, time: "10:00", svcIdx: 0, staffIdx: 1, customer: "Ece Korkmaz", phone: "05337788990", status: "completed", pay: "cash" },
    { offset: 0, time: "11:00", svcIdx: 2, staffIdx: 2, customer: "Buse Çelik", phone: "05423345566", status: "completed", pay: "card" },
    { offset: 0, time: "12:00", svcIdx: 4, staffIdx: 3, customer: "Nazlı Şahin", phone: "05556677889", status: "completed", pay: "cash" },
    { offset: 0, time: "13:30", svcIdx: 1, staffIdx: 0, customer: "Melis Arslan", phone: "05442233445", status: "completed", pay: "transfer" },
    { offset: 0, time: "15:00", svcIdx: 5, staffIdx: 2, customer: "Gamze Polat", phone: "05361122334", status: "confirmed", pay: null, note: "Doğal gül kurusu tonu" },
    { offset: 0, time: "16:30", svcIdx: 7, staffIdx: 1, customer: "Derya Yıldız", phone: "05378899001", status: "confirmed", pay: null },
    { offset: 0, time: "18:00", svcIdx: 6, staffIdx: 3, customer: "İrem Koç", phone: "05359988776", status: "pending", pay: null, note: "Akşam daveti için makyaj" },
    { offset: 0, time: "19:00", svcIdx: 3, staffIdx: 0, customer: "Zehra Kaya", phone: "05326549871", status: "pending", pay: null },
    // Upcoming days
    { offset: 1, time: "10:30", svcIdx: 1, staffIdx: 0, customer: "Sinem Yalçın", phone: "05339876543", status: "confirmed", pay: null },
    { offset: 1, time: "13:00", svcIdx: 2, staffIdx: 2, customer: "Cansu Doğan", phone: "05427654321", status: "pending", pay: null },
    { offset: 1, time: "15:30", svcIdx: 6, staffIdx: 3, customer: "Betül Erdoğan", phone: "05381234567", status: "confirmed", pay: null },
    { offset: 2, time: "11:00", svcIdx: 3, staffIdx: 1, customer: "Hande Demirci", phone: "05392345678", status: "confirmed", pay: null },
    { offset: 2, time: "14:30", svcIdx: 5, staffIdx: 2, customer: "Pınar Özer", phone: "05313456789", status: "pending", pay: null },
    // Past 18 days (long-running history)
    { offset: -1, time: "10:00", svcIdx: 3, staffIdx: 0, customer: "Sude Kurt", phone: "05383344556", status: "completed", pay: "card" },
    { offset: -1, time: "12:30", svcIdx: 2, staffIdx: 2, customer: "Ceren Öztürk", phone: "05394455667", status: "completed", pay: "cash" },
    { offset: -1, time: "15:00", svcIdx: 0, staffIdx: 1, customer: "Deniz Acar", phone: "05364567890", status: "completed", pay: "card" },
    { offset: -1, time: "17:00", svcIdx: 6, staffIdx: 3, customer: "Tuğçe Aydınlı", phone: "05315566778", status: "completed", pay: "transfer" },
    { offset: -2, time: "11:00", svcIdx: 1, staffIdx: 0, customer: "Yasemin Kılıç", phone: "05346677889", status: "completed", pay: "cash" },
    { offset: -2, time: "14:00", svcIdx: 5, staffIdx: 2, customer: "Nehir Yüksel", phone: "05355678901", status: "completed", pay: "card" },
    { offset: -2, time: "16:30", svcIdx: 4, staffIdx: 3, customer: "Aslıhan Tunç", phone: "05376789012", status: "completed", pay: "cash" },
    { offset: -3, time: "10:30", svcIdx: 7, staffIdx: 1, customer: "Burcu Karataş", phone: "05417890123", status: "completed", pay: "card" },
    { offset: -3, time: "13:30", svcIdx: 3, staffIdx: 0, customer: "Gizem Taş", phone: "05428901234", status: "completed", pay: "debt", note: "Haftaya ödenecek" },
    { offset: -4, time: "11:30", svcIdx: 2, staffIdx: 2, customer: "İlayda Vural", phone: "05439012345", status: "completed", pay: "card" },
    { offset: -4, time: "15:00", svcIdx: 6, staffIdx: 3, customer: "Kübra Şimşek", phone: "05440123456", status: "completed", pay: "transfer" },
    { offset: -5, time: "12:00", svcIdx: 1, staffIdx: 1, customer: "Lale Çetin", phone: "05451234567", status: "completed", pay: "cash" },
    { offset: -6, time: "10:00", svcIdx: 5, staffIdx: 0, customer: "Mine Tekin", phone: "05462345678", status: "completed", pay: "card" },
    { offset: -6, time: "14:00", svcIdx: 0, staffIdx: 1, customer: "Nisa Bulut", phone: "05321119988", status: "completed", pay: "cash" },
    { offset: -8, time: "13:00", svcIdx: 3, staffIdx: 0, customer: "Özge Kalkan", phone: "05332228877", status: "completed", pay: "card" },
    { offset: -9, time: "16:00", svcIdx: 2, staffIdx: 2, customer: "Pelin Güler", phone: "05343337766", status: "completed", pay: "transfer" },
    { offset: -11, time: "11:00", svcIdx: 6, staffIdx: 3, customer: "Rüya Aslan", phone: "05354446655", status: "completed", pay: "card" },
    { offset: -13, time: "14:30", svcIdx: 1, staffIdx: 1, customer: "Simge Bozkurt", phone: "05365555544", status: "completed", pay: "cash" },
    { offset: -15, time: "12:00", svcIdx: 3, staffIdx: 0, customer: "Şeyma Yalın", phone: "05376664433", status: "completed", pay: "card" },
    { offset: -17, time: "15:30", svcIdx: 5, staffIdx: 2, customer: "Yağmur Demir", phone: "05387773322", status: "completed", pay: "debt" },
  ];

  return rows.map((r, idx) => {
    const svc = FALLBACK_SERVICES[r.svcIdx] ?? FALLBACK_SERVICES[0];
    const st = staff[r.staffIdx] ?? staff[0];
    const startMin = timeToMinutes(r.time);
    const endTime = minutesToTime(startMin + svc.duration_minutes);
    return {
      id: `sim-appt-${String(idx + 1).padStart(2, "0")}`,
      service_id: svc.id,
      barber_id: st.id,
      barber_name: st.name,
      payment_method: r.pay,
      final_price: r.status === "completed" ? svc.price : null,
      customer_name: r.customer,
      customer_phone: r.phone,
      appointment_date: d(r.offset),
      start_time: `${r.time}:00`,
      end_time: `${endTime}:00`,
      status: r.status,
      customer_note: r.note ?? "",
      admin_note: "",
      created_at: now,
      updated_at: now,
      service: {
        id: svc.id,
        name: svc.name,
        price: svc.price,
        duration_minutes: svc.duration_minutes,
      },
    };
  });
}

function buildSimulatedKasaEntries(): KasaEntry[] {
  const { dateStr: today } = getTodayInTimezone("Europe/Istanbul");
  const d = (offset: number) => addDaysToDateString(today, offset);
  const now = new Date().toISOString();

  return [
    {
      id: "sim-kasa-01",
      type: "income",
      amount: 1450,
      payment_method: "card",
      description: "Hyaluronik Nemlendirici Serum Satışı — Ayşe Aksoy",
      entry_date: d(0),
      barber_id: "barber-elif",
      barber_name: "Elif Yılmaz",
      appointment_id: null,
      created_by: "Yönetici",
      created_at: now,
    },
    {
      id: "sim-kasa-02",
      type: "income",
      amount: 680,
      payment_method: "cash",
      description: "Kütikül Bakım Yağı & El Kremi Seti — Buse Çelik",
      entry_date: d(0),
      barber_id: "barber-selin",
      barber_name: "Selin Demir",
      appointment_id: null,
      created_by: "Kasa Paneli",
      created_at: now,
    },
    {
      id: "sim-kasa-03",
      type: "income",
      amount: 920,
      payment_method: "card",
      description: "SPF 50+ Güneş Koruyucu Krem Satışı — Ece Korkmaz",
      entry_date: d(-1),
      barber_id: "barber-zeynep",
      barber_name: "Zeynep Kaya",
      appointment_id: null,
      created_by: "Yönetici",
      created_at: now,
    },
    {
      id: "sim-kasa-04",
      type: "expense",
      amount: 4800,
      payment_method: "transfer",
      description: "Cilt Bakım Serumları & Maske Stok Tedariki",
      entry_date: d(-2),
      barber_id: null,
      barber_name: null,
      appointment_id: null,
      created_by: "Yönetici",
      created_at: now,
    },
    {
      id: "sim-kasa-05",
      type: "income",
      amount: 1150,
      payment_method: "transfer",
      description: "Profesyonel Makyaj Sabitleyici & Dudak Balmı — Tuğçe Aydınlı",
      entry_date: d(-3),
      barber_id: "barber-merve",
      barber_name: "Merve Aydın",
      appointment_id: null,
      created_by: "Kasa Paneli",
      created_at: now,
    },
    {
      id: "sim-kasa-06",
      type: "expense",
      amount: 1650,
      payment_method: "cash",
      description: "Tek Kullanımlık Havlu, Spatula & Eldiven Tedariki",
      entry_date: d(-5),
      barber_id: null,
      barber_name: null,
      appointment_id: null,
      created_by: "Yönetici",
      created_at: now,
    },
    {
      id: "sim-kasa-07",
      type: "expense",
      amount: 3200,
      payment_method: "transfer",
      description: "Hydrafacial Başlık & Solüsyon Bakım Paketi",
      entry_date: d(-10),
      barber_id: null,
      barber_name: null,
      appointment_id: null,
      created_by: "Yönetici",
      created_at: now,
    },
  ];
}

function ensureStore(): Appointment[] {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      const seeded = buildSimulatedAppointments();
      fs.writeFileSync(STORE_FILE, JSON.stringify(seeded, null, 2), "utf8");
      return seeded;
    }
    const raw = fs.readFileSync(STORE_FILE, "utf8");
    const parsed = JSON.parse(raw) as Appointment[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return buildSimulatedAppointments();
  }
}

function writeStore(items: Appointment[]): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_FILE, JSON.stringify(items, null, 2), "utf8");
}

function attachService(item: Appointment): Appointment {
  const svc = FALLBACK_SERVICES.find((s) => s.id === item.service_id);
  return {
    ...item,
    service: svc
      ? {
        id: svc.id,
        name: svc.name,
        price: svc.price,
        duration_minutes: svc.duration_minutes,
      }
      : item.service ?? null,
  };
}

export function getDevAppointments(): Appointment[] {
  const items = ensureStore().map(attachService);
  return items.sort((a, b) => {
    const dateCmp = b.appointment_date.localeCompare(a.appointment_date);
    if (dateCmp !== 0) return dateCmp;
    return b.start_time.localeCompare(a.start_time);
  });
}

export function getDevBookedSlots(
  dateStr: string,
  barberId?: string | null
): BookedSlot[] {
  return ensureStore()
    .filter(
      (a) =>
        a.appointment_date === dateStr &&
        (a.status === "pending" || a.status === "confirmed") &&
        (barberId === undefined || (a.barber_id ?? null) === barberId)
    )
    .map((a) => ({ start_time: a.start_time, end_time: a.end_time }));
}

export function createDevAppointment(params: {
  service_id: string;
  barber_id?: string | null;
  barber_name?: string | null;
  final_price?: number | null;
  duration_minutes?: number | null;
  customer_name: string;
  customer_phone: string;
  appointment_date: string;
  start_time: string;
  customer_note: string;
  buffer_minutes?: number;
  status?: "pending" | "confirmed";
}): { data?: Appointment; error?: string } {
  const svc = FALLBACK_SERVICES.find((s) => s.id === params.service_id);
  if (!svc) {
    return { error: "Seçilen hizmet bulunamadı." };
  }

  const startMin = timeToMinutes(params.start_time);
  const effectiveDuration =
    params.duration_minutes && params.duration_minutes > 0
      ? params.duration_minutes
      : svc.duration_minutes;
  const endMin = startMin + effectiveDuration;
  const endTime = minutesToTime(endMin);
  const buffer = params.buffer_minutes ?? 0;

  const existing = ensureStore();
  const targetBarberId = params.barber_id ?? null;
  const hasConflict = existing.some((a) => {
    if (
      a.appointment_date !== params.appointment_date ||
      (a.status !== "pending" && a.status !== "confirmed") ||
      (a.barber_id ?? null) !== targetBarberId
    ) {
      return false;
    }
    const aStart = timeToMinutes(a.start_time) - buffer;
    const aEnd = timeToMinutes(a.end_time) + buffer;
    return aStart < endMin && aEnd > startMin;
  });

  if (hasConflict) {
    return {
      error: "Bu berber için seçilen saat dilimi dolu. Lütfen başka bir saat seçin.",
    };
  }

  const now = new Date().toISOString();
  const created: Appointment = {
    id: crypto.randomUUID(),
    service_id: params.service_id,
    barber_id: params.barber_id ?? null,
    barber_name: params.barber_name ?? null,
    payment_method: null,
    final_price:
      params.final_price !== undefined && params.final_price !== null
        ? Number(params.final_price)
        : null,
    customer_name: params.customer_name.trim(),
    customer_phone: params.customer_phone.trim(),
    appointment_date: params.appointment_date,
    start_time: `${params.start_time}:00`,
    end_time: `${endTime}:00`,
    status: params.status ?? "pending",
    customer_note: params.customer_note.trim(),
    admin_note: "",
    created_at: now,
    updated_at: now,
    service: {
      id: svc.id,
      name: svc.name,
      price: svc.price,
      duration_minutes: svc.duration_minutes,
    },
  };

  writeStore([created, ...existing]);
  return { data: created };
}

export function updateDevAppointmentStatus(params: {
  id: string;
  status: AppointmentStatus;
  admin_note?: string;
  barber_id?: string | null;
  barber_name?: string | null;
  payment_method?: PaymentMethod | null;
  final_price?: number | null;
}): boolean {
  const items = ensureStore();
  const idx = items.findIndex((a) => a.id === params.id);
  if (idx === -1) return false;

  items[idx] = {
    ...items[idx],
    status: params.status,
    ...(typeof params.admin_note === "string"
      ? { admin_note: params.admin_note.trim() }
      : {}),
    ...(params.barber_id !== undefined ? { barber_id: params.barber_id } : {}),
    ...(params.barber_name !== undefined
      ? { barber_name: params.barber_name }
      : {}),
    ...(params.payment_method !== undefined
      ? { payment_method: params.payment_method }
      : {}),
    ...(params.final_price !== undefined
      ? { final_price: params.final_price }
      : {}),
    updated_at: new Date().toISOString(),
  };

  writeStore(items);
  return true;
}

export function collectDevDebt(params: {
  kind: "appointment" | "entry";
  id: string;
  payment_method: "cash" | "card" | "transfer";
  amount: number;
  collected_date: string;
  previous_date?: string;
}): boolean {
  if (params.kind === "appointment") {
    const items = ensureStore();
    const idx = items.findIndex((a) => a.id === params.id);
    if (idx === -1) return false;
    items[idx] = {
      ...items[idx],
      payment_method: params.payment_method,
      final_price: params.amount,
      appointment_date: params.collected_date,
      admin_note: params.previous_date
        ? `Borç tahsil edildi (önceki tarih: ${params.previous_date})`
        : "Borç tahsil edildi",
      updated_at: new Date().toISOString(),
    };
    writeStore(items);
    return true;
  }

  const entries = ensureKasaStore();
  const idx = entries.findIndex((e) => e.id === params.id);
  if (idx === -1) return false;
  entries[idx] = {
    ...entries[idx],
    payment_method: params.payment_method,
    amount: params.amount,
    entry_date: params.collected_date,
  };
  writeKasaStore(entries);
  return true;
}

export function getDevReelUrls(): string[] {
  try {
    if (!fs.existsSync(REELS_FILE)) return [];
    const raw = fs.readFileSync(REELS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.map((item) => (typeof item === "string" ? item.trim() : ""))
      : [];
  } catch {
    return [];
  }
}

export function saveDevReelUrls(urls: string[]): string[] {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  const normalized = urls.slice(0, 4).map((u) => u.trim());
  fs.writeFileSync(REELS_FILE, JSON.stringify(normalized, null, 2), "utf8");
  return normalized;
}

function ensureGalleryStore(): GalleryImage[] {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    if (!fs.existsSync(GALLERY_FILE)) {
      fs.writeFileSync(
        GALLERY_FILE,
        JSON.stringify(FALLBACK_GALLERY, null, 2),
        "utf8"
      );
      return [...FALLBACK_GALLERY];
    }
    const raw = fs.readFileSync(GALLERY_FILE, "utf8");
    const parsed = JSON.parse(raw) as GalleryImage[];
    return Array.isArray(parsed) ? parsed : [...FALLBACK_GALLERY];
  } catch {
    return [...FALLBACK_GALLERY];
  }
}

function writeGalleryStore(items: GalleryImage[]): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  fs.writeFileSync(GALLERY_FILE, JSON.stringify(items, null, 2), "utf8");
}

export function getDevGalleryImages(): GalleryImage[] {
  return ensureGalleryStore().sort((a, b) => {
    const orderCmp = a.sort_order - b.sort_order;
    if (orderCmp !== 0) return orderCmp;
    return b.created_at.localeCompare(a.created_at);
  });
}

export function addDevGalleryImage(params: {
  storage_path: string;
  alt_text: string;
  caption: string;
  category: GalleryCategory;
  sort_order: number;
  is_visible: boolean;
}): GalleryImage {
  const items = ensureGalleryStore();
  const created: GalleryImage = {
    id: crypto.randomUUID(),
    storage_path: params.storage_path,
    alt_text: params.alt_text.trim(),
    caption: params.caption.trim(),
    category: params.category,
    sort_order: params.sort_order,
    is_visible: params.is_visible,
    created_at: new Date().toISOString(),
  };
  writeGalleryStore([created, ...items]);
  return created;
}

export function updateDevGalleryImage(params: {
  id: string;
  is_visible: boolean;
  sort_order: number;
  alt_text: string;
  caption: string;
}): boolean {
  const items = ensureGalleryStore();
  const idx = items.findIndex((img) => img.id === params.id);
  if (idx === -1) return false;
  items[idx] = {
    ...items[idx],
    is_visible: params.is_visible,
    sort_order: params.sort_order,
    alt_text: params.alt_text.trim(),
    caption: params.caption.trim(),
  };
  writeGalleryStore(items);
  return true;
}

export function deleteDevGalleryImage(id: string): boolean {
  const items = ensureGalleryStore();
  const target = items.find((img) => img.id === id);
  if (!target) return false;

  if (target.storage_path.startsWith("/media/gallery/custom-")) {
    const absPath = path.join(
      process.cwd(),
      "public",
      target.storage_path.replace(/^\/+/, "")
    );
    if (fs.existsSync(absPath)) {
      try {
        fs.unlinkSync(absPath);
      } catch {
        // Ignore cleanup failure
      }
    }
  }

  writeGalleryStore(items.filter((img) => img.id !== id));
  return true;
}

// --- Barbers (Düz Berberler) ---

function ensureBarbersStore(): Barber[] {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    if (!fs.existsSync(BARBERS_FILE)) {
      const now = new Date().toISOString();
      const seeded: Barber[] = [
        {
          id: "barber-elif",
          name: "Elif Yılmaz",
          title: "Baş Uzman Estetisyen",
          pin: "1234",
          is_active: true,
          created_at: now,
          updated_at: now,
        },
        {
          id: "barber-zeynep",
          name: "Zeynep Kaya",
          title: "Cilt Bakımı Uzmanı",
          pin: "1234",
          is_active: true,
          created_at: now,
          updated_at: now,
        },
        {
          id: "barber-selin",
          name: "Selin Demir",
          title: "Tırnak & Kalıcı Makyaj Uzmanı",
          pin: "1234",
          is_active: true,
          created_at: now,
          updated_at: now,
        },
        {
          id: "barber-merve",
          name: "Merve Aydın",
          title: "Epilasyon & Makyaj Uzmanı",
          pin: "1234",
          is_active: true,
          created_at: now,
          updated_at: now,
        },
      ];
      fs.writeFileSync(BARBERS_FILE, JSON.stringify(seeded, null, 2), "utf8");
      return seeded;
    }
    const raw = fs.readFileSync(BARBERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as Barber[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBarbersStore(items: Barber[]): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  fs.writeFileSync(BARBERS_FILE, JSON.stringify(items, null, 2), "utf8");
}

export function getDevBarbers(): Barber[] {
  return ensureBarbersStore().sort((a, b) =>
    a.name.localeCompare(b.name, "tr")
  );
}

export function getDevActiveBarbers(): Barber[] {
  return getDevBarbers().filter((b) => b.is_active);
}

export function getDevBarberById(id: string): Barber | null {
  return ensureBarbersStore().find((b) => b.id === id) ?? null;
}

export function upsertDevBarber(params: {
  id?: string;
  name: string;
  title: string;
  pin: string;
  is_active: boolean;
}): Barber {
  const items = ensureBarbersStore();
  const now = new Date().toISOString();

  if (params.id) {
    const idx = items.findIndex((b) => b.id === params.id);
    if (idx !== -1) {
      items[idx] = {
        ...items[idx],
        name: params.name.trim(),
        title: params.title.trim() || "Berber",
        pin: params.pin.trim(),
        is_active: params.is_active,
        updated_at: now,
      };
      writeBarbersStore(items);
      return items[idx];
    }
  }

  const created: Barber = {
    id: crypto.randomUUID(),
    name: params.name.trim(),
    title: params.title.trim() || "Berber",
    pin: params.pin.trim(),
    is_active: params.is_active,
    created_at: now,
    updated_at: now,
  };

  writeBarbersStore([...items, created]);
  return created;
}

export function deleteDevBarber(id: string): boolean {
  const items = ensureBarbersStore();
  const target = items.find((b) => b.id === id);
  if (!target) return false;
  const hasHistory =
    ensureStore().some((a) => a.barber_id === id) ||
    ensureKasaStore().some((k) => k.barber_id === id);
  if (hasHistory) {
    const updated = items.map((b) =>
      b.id === id
        ? {
            ...b,
            is_active: false,
            title: "__DELETED__",
            pin: `deleted-${Date.now()}`,
          }
        : b
    );
    writeBarbersStore(updated);
    return true;
  }
  const next = items.filter((b) => b.id !== id);
  writeBarbersStore(next);
  return true;
}

// --- Kasa (Cash Register Entries) ---

function ensureKasaStore(): KasaEntry[] {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    if (!fs.existsSync(KASA_FILE)) {
      const seeded = buildSimulatedKasaEntries();
      fs.writeFileSync(KASA_FILE, JSON.stringify(seeded, null, 2), "utf8");
      return seeded;
    }
    const raw = fs.readFileSync(KASA_FILE, "utf8");
    const parsed = JSON.parse(raw) as KasaEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return buildSimulatedKasaEntries();
  }
}

function writeKasaStore(items: KasaEntry[]): void {
  if (!fs.existsSync(STORE_DIR)) {
    fs.mkdirSync(STORE_DIR, { recursive: true });
  }
  fs.writeFileSync(KASA_FILE, JSON.stringify(items, null, 2), "utf8");
}

export function getDevKasaEntries(): KasaEntry[] {
  return ensureKasaStore().sort((a, b) => {
    const dateCmp = b.entry_date.localeCompare(a.entry_date);
    if (dateCmp !== 0) return dateCmp;
    return b.created_at.localeCompare(a.created_at);
  });
}

export function createDevKasaEntry(params: {
  type: KasaEntryType;
  amount: number;
  payment_method: PaymentMethod;
  description: string;
  entry_date: string;
  barber_id?: string | null;
  barber_name?: string | null;
  appointment_id?: string | null;
  created_by: string;
}): KasaEntry {
  const items = ensureKasaStore();
  const created: KasaEntry = {
    id: crypto.randomUUID(),
    type: params.type,
    amount: Number(params.amount),
    payment_method: params.payment_method,
    description: params.description.trim(),
    entry_date: params.entry_date,
    barber_id: params.barber_id ?? null,
    barber_name: params.barber_name ?? null,
    appointment_id: params.appointment_id ?? null,
    created_by: params.created_by,
    created_at: new Date().toISOString(),
  };
  writeKasaStore([created, ...items]);
  return created;
}

export function deleteDevKasaEntry(id: string): boolean {
  const items = ensureKasaStore();
  const next = items.filter((e) => e.id !== id);
  if (next.length === items.length) return false;
  writeKasaStore(next);
  return true;
}
