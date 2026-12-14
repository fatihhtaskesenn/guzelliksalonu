import type { BusinessSettings, GalleryImage, Service } from "@/types/database";

export const DEFAULT_BUSINESS_SETTINGS: BusinessSettings = {
  id: 1,
  business_name: "Salon Stüdyo",
  tagline: "Özenli Bakım, Modern Stil",
  description:
    "Kişiye özel bakım hizmetleri ve profesyonel dokunuşlarla modern salon deneyimi.",
  about_title: "Ustalıkla Şekillenen Zamansız Tarz",
  about_content:
    "Yılların deneyimini modern tekniklerle birleştiriyoruz. Her misafirimize özenli ve hijyenik bir bakım deneyimi sunuyoruz. Acele etmeden, her detaya hak ettiği özeni göstererek çalışıyoruz.",
  hero_title: "Işıltınız imajınız olsun",
  hero_subtitle:
    "Bakım hizmetlerimiz için saniyeler içinde online randevunuzu oluşturun.",
  hero_image_path: null,
  logo_path: null,
  address: "Gaziantep Merkez",
  phone: "0505 5005 0505",
  whatsapp: "9050550050505",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
  maps_url: "https://maps.google.com/?q=Gaziantep+Merkez",
  footer_text: "Özenli hizmet, sakin atmosfer ve dakik randevu deneyimi.",
  working_hours: {
    monday: { is_open: true, open: "09:00", close: "21:00" },
    tuesday: { is_open: true, open: "09:00", close: "21:00" },
    wednesday: { is_open: true, open: "09:00", close: "21:00" },
    thursday: { is_open: true, open: "09:00", close: "21:00" },
    friday: { is_open: true, open: "09:00", close: "21:00" },
    saturday: { is_open: true, open: "09:00", close: "21:00" },
    sunday: { is_open: false, open: "09:00", close: "21:00" },
  },
  slot_interval_minutes: 30,
  buffer_minutes: 0,
  allow_same_day: true,
  max_advance_days: 30,
  auto_confirm_appointments: false,
  timezone: "Europe/Istanbul",
  updated_at: new Date().toISOString(),
};

export const FALLBACK_SERVICES: Service[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    name: "LED Işık Terapisi",
    description:
      "Cilt tonunu eşitleyen, kolajen üretimini destekleyen ve cilde canlılık kazandıran yenileyici LED fototerapi uygulaması.",
    price: 1200,
    duration_minutes: 40,
    image_path: "/media/gs_foto/gs1.jpg",
    is_active: true,
    sort_order: 1,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000002",
    name: "Yüz Masajı & Cilt Bakımı",
    description:
      "Cilt tipinize özel serumlar eşliğinde lenf drenaj destekli yüz masajı, derin nemlendirme ve rahatlatıcı bakım ritüeli.",
    price: 1500,
    duration_minutes: 50,
    image_path: "/media/gs_foto/gs2.jpg",
    is_active: true,
    sort_order: 2,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000003",
    name: "Protez Tırnak & Kalıcı Oje",
    description:
      "Doğal ve zarif görünüm sunan jel/akrilik protez tırnak, manikür ve uzun süre parlaklığını koruyan kalıcı oje uygulaması.",
    price: 950,
    duration_minutes: 75,
    image_path: "/media/gs_foto/gs3.jpg",
    is_active: true,
    sort_order: 3,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000004",
    name: "Hydrafacial Cilt Bakımı",
    description:
      "Vakumlu vortex teknolojisiyle gözenekleri nazikçe arındıran, siyah nokta temizliği ve yoğun hyaluronik nem yüklemesi sağlayan bakım.",
    price: 2200,
    duration_minutes: 60,
    image_path: "/media/gs_foto/gs4.jpg",
    is_active: true,
    sort_order: 4,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000005",
    name: "Sir Ağda & Epilasyon",
    description:
      "Hassas ciltlere uygun doğal içerikli ılık sir ağda ile hijyenik, konforlu ve uzun süreli pürüzsüzlük uygulaması.",
    price: 650,
    duration_minutes: 30,
    image_path: "/media/gs_foto/gs5.jpg",
    is_active: true,
    sort_order: 5,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000006",
    name: "Kalıcı Dudak Renklendirme",
    description:
      "Dudak hatlarını belirginleştiren, solgunluğu gideren ve doğal gül tonlarında canlılık kazandıran mikropigmentasyon uygulaması.",
    price: 3500,
    duration_minutes: 90,
    image_path: "/media/gs_foto/gs6.jpg",
    is_active: true,
    sort_order: 6,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000007",
    name: "Profesyonel Makyaj",
    description:
      "Özel gün, davet ve çekimler için yüz hatlarınızı öne çıkaran, gün boyu kalıcılığını koruyan profesyonel makyaj tasarımı.",
    price: 2000,
    duration_minutes: 60,
    image_path: "/media/gs_foto/gs7.jpg",
    is_active: true,
    sort_order: 7,
    created_at: "",
    updated_at: "",
  },
  {
    id: "00000000-0000-4000-8000-000000000008",
    name: "Kaş Tasarımı & Laminasyon",
    description:
      "Yüz oranınıza uygun kaş alımı, besleyici keratin laminasyon ve doğal dolgunluk veren şekillendirme uygulaması.",
    price: 750,
    duration_minutes: 35,
    image_path: "/media/gs_foto/gs8.jpg",
    is_active: true,
    sort_order: 8,
    created_at: "",
    updated_at: "",
  },
];

export const FALLBACK_GALLERY: GalleryImage[] = [];
