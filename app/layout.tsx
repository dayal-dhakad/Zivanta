import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap"
});

const siteUrl = "https://zivanta.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zivanta | Tradition in Every Sip",
  description:
    "India's naturally fermented probiotic drink, inspired by generations of recipes and crafted for modern rituals.",
  keywords: ["Zivanta", "kanji", "probiotic drink", "fermented beverage", "Indian wellness"],
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Zivanta",
    title: "Zivanta | Tradition in Every Sip",
    description:
      "Naturally fermented. Traditionally crafted. Made for the modern Indian table.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Zivanta — Tradition in Every Sip"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zivanta | Tradition in Every Sip",
    description:
      "Naturally fermented. Traditionally crafted.",
    images: ["/opengraph-image"]
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  }
};

export const viewport: Viewport = {
  themeColor: "#F9F7F2",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
