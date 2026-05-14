import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import { WebVitals } from "@/components/web-vitals";
import { contact } from "@/lib/daje-data";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

const body = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dajemedfield.com"),
  title: {
    default: "Daje Medfield - Crafted by Hand. Rooted in Italy.",
    template: "%s | Daje Medfield",
  },
  description: `Daje is a Roman-style Italian bakery at ${contact.address} in ${contact.city}, ${contact.state}. Walk in for fresh goods while they last or pre-order focaccia, bread, bomboloni, croissants, antipasto, and recurring pickups by text.`,
  keywords: [
    "Daje Medfield",
    "Italian bakery Medfield MA",
    "Roman-style focaccia",
    "focaccia romana Massachusetts",
    "bomboloni Medfield",
    "croissants Medfield",
    "antipasto board Medfield",
    "Italian bread Medfield",
    "special order bakery Medfield",
    "holiday bakery preorders Medfield",
    "Italian bakery MetroWest Boston",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.dajemedfield.com/",
    siteName: "Daje Medfield",
    title: "Daje Medfield - Roman Focaccia, Pastries, and Antipasto",
    description: "Fresh Roman-style focaccia, bread, bomboloni, croissants, antipasto, and party pre-orders in Medfield, Massachusetts.",
    images: [{ url: "/photos/p-hero-rossa.jpg", width: 1200, height: 1600, alt: "Rossa alla Romana focaccia from Daje Medfield" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daje Medfield - Roman Focaccia, Pastries, and Antipasto",
    description: "Walk in while supply lasts or pre-order fresh Italian bakery goods, focaccia sheets, and antipasto in Medfield, MA.",
    images: ["/photos/p-hero-rossa.jpg"],
  },
  category: "food",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4ece0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <WebVitals />
        {children}
      </body>
    </html>
  );
}
