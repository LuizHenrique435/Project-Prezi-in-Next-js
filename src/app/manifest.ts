import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Grupo Tool Services",
    short_name: "Grupo Tool",
    lang: "pt-BR",
    start_url: "/?modo=totem",
    scope: "/",
    display: "fullscreen",
    orientation: "portrait",
    background_color: "#11161a",
    theme_color: "#11161a",
    icons: [
      { src: "/logos/totem-192.png", sizes: "192x192", type: "image/png" },
      { src: "/logos/totem-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
