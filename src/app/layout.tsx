import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#E8D2B5",
};

export function generateMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: "/",
    },
    title: "NoWave — Wireless Table-Service Lamps | Bengaluru",
    description:
      "Wireless Channapatna wood table lamps built in Bengaluru. Warm ambient glow by default—one silent 180° tilt turns crimson to alert waitstaff.",
    keywords: [
      "NoWave",
      "hospitality hardware",
      "Bengaluru café lamps",
      "table service lamps",
      "wireless restaurant lamp",
      "restaurant table turnover",
      "Indiranagar cafés",
      "Koramangala microbreweries",
      "smart table lamp",
    ],
    authors: [{ name: "NoWave Hardware Labs Bengaluru", url: siteUrl }],
    icons: {
      icon: [
        { url: "/favicon.png", sizes: "64x64", type: "image/png" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    openGraph: {
      title: "NoWave — Wireless Table-Service Lamps | Bengaluru",
      description:
        "Wireless Channapatna wood table lamps built in Bengaluru. Warm ambient glow by default—one silent 180° tilt turns crimson to alert waitstaff.",
      url: siteUrl,
      siteName: "NoWave",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/images/nowave-logo.png",
          width: 769,
          height: 769,
          alt: "NoWave Official Laser-Engraved Wooden Logo Emblem",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "NoWave — Wireless Table-Service Lamps | Bengaluru",
      description:
        "Wireless Channapatna wood table lamps built in Bengaluru. Warm ambient glow by default—one silent 180° tilt turns crimson to alert waitstaff.",
      images: ["/images/nowave-logo.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${sans.variable} ${serif.variable} font-sans antialiased bg-cream-beige-light text-burgundy-ink selection:bg-burgundy selection:text-cream-beige-light overflow-x-hidden min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
