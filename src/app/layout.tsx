import type { Metadata, Viewport } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

// Headings look like a university prospectus. Everything else is plain and easy to read.
const heading = Source_Serif_4({ subsets: ["latin"], weight: "600", variable: "--font-heading", display: "swap" });
const text = Figtree({ subsets: ["latin", "latin-ext"], variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: admission routes from Class 10 to MBA`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "Admission2Placement: all courses, admission to placement" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
