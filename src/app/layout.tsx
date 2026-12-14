import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Urbanist } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans-body",
  display: "swap",
});

const displayFont = Urbanist({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-serif-display",
  display: "swap",
});

const scriptFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  style: ["italic"],
  variable: "--font-script-handwriting",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#fdeef4",
};

export const metadata: Metadata = {
  title: {
    default: "Salon Stüdyo | Modern Bakım & Online Randevu",
    template: "%s | Salon Stüdyo",
  },
  description:
    "Kişiye özel bakım hizmetleri ve profesyonel dokunuşlar. Saniyeler içinde online randevunuzu oluşturun.",
  appleWebApp: {
    capable: true,
    title: "Salon Stüdyo",
    statusBarStyle: "black-translucent",
  },
  openGraph: {
    title: "Salon Stüdyo | Modern Bakım & Online Randevu",
    description:
      "Kişiye özel bakım hizmetleri ve online randevu deneyimi.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${plusJakarta.variable} ${displayFont.variable} ${scriptFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
