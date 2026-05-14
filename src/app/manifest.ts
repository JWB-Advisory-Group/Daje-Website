import type { MetadataRoute } from "next";
import { contact } from "@/lib/daje-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daje Medfield",
    short_name: "Daje",
    description: `Roman-style Italian bakery at ${contact.address}, ${contact.city}, ${contact.state}. Walk in for fresh focaccia, pastries, and bread, or pre-order by text.`,
    start_url: "/",
    display: "standalone",
    background_color: "#f4ece0",
    theme_color: "#f4ece0",
    icons: [
      { src: "/photos/daje-seal-logo.png", sizes: "192x192", type: "image/png" },
      { src: "/photos/daje-seal-logo.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
