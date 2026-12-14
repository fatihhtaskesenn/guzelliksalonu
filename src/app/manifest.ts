import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Salon Stüdyo",
    short_name: "Salon Stüdyo",
    description:
      "Kişiye özel bakım hizmetleri ve online randevu uygulaması.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdeef4",
    theme_color: "#fdeef4",
    icons: [],
  };
}
