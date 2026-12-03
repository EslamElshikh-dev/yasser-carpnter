import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ياسر للنجارة",
    short_name: "ياسر للنجارة",
    id: "/",
    start_url: "/",
    lang: "ar-SA",
    dir: "rtl",
    display: "standalone",
    background_color: "#f8f6f0",
    theme_color: "#1c271f",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
