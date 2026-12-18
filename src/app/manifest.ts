import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} – Électricien à Toulouse`,
    short_name: SITE.name,
    description: "Électricien à Toulouse et en Occitanie : rénovation, tableau, dépannage, bornes de recharge.",
    start_url: "/",
    display: "standalone",
    background_color: "#2ad4ff",
    theme_color: "#62dfff",
    lang: "fr",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
