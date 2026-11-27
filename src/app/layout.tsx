import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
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
  themeColor: "#0A0A0A",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nowave.in"),
  title: "NoWave — Wireless Invertible Table-Service Lamps | Bengaluru",
  description:
    "With NoWave, your guests never have to wave again. Lathe-turned Channapatna wooden table lamps engineered in Bengaluru. Warm ambient lighting by default—one silent 180° tilt signals your staff.",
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
  authors: [{ name: "NoWave Hardware Labs Bengaluru", url: "https://nowave.in" }],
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
    title: "NoWave — No Wave. Just Tilt.",
    description: "Silent, wireless turned wooden table-service lamps engineered for Bengaluru's premier specialty cafés and microbreweries.",
    url: "https://nowave.in",
    siteName: "NoWave.in",
    type: "website",
    images: [
      {
        url: "/images/nowave-logo.png",
        width: 800,
        height: 800,
        alt: "NoWave Official Laser-Engraved Wooden Logo Emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NoWave — No Wave. Just Tilt.",
    description: "Silent, wireless table-service lamps engineered for Bengaluru's premier specialty cafés and microbreweries.",
    images: ["/images/nowave-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${sans.variable} ${serif.variable} font-sans antialiased bg-nowave-bg text-nowave-parchment selection:bg-nowave-brass selection:text-black overflow-x-hidden min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
