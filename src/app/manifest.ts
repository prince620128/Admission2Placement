import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Lets a phone or computer install the website like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: site.name,
    short_name: "A2P",
    description: site.description,
    lang: "en-IN",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    categories: ["education"],
    icons: [
      { src: "/app/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/app/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/app/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    // What a long press on the icon offers.
    shortcuts: [
      { name: "Check status", url: "/track" },
      { name: "Pass planner", url: "/pass-planner" },
      { name: "Universities", url: "/universities" },
    ],
  };
}
