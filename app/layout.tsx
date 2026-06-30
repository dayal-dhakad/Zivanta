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
    "Experience India's naturally fermented traditional beverage crafted using authentic recipes and timeless preparation methods.",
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
      "Experience India's naturally fermented traditional beverage crafted using authentic recipes and timeless preparation methods.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Zivanta naturally fermented beverage bottle on a dark luxury background"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zivanta | Tradition in Every Sip",
    description:
      "Experience India's naturally fermented traditional beverage crafted using authentic recipes and timeless preparation methods.",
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
  themeColor: "#0B0B0B",
  colorScheme: "dark",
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
