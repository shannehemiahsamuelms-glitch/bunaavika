import type { Metadata, Viewport } from "next";
import { Playfair_Display, Space_Grotesk, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Bunaavika | Handcrafted Sarees from India's Finest Weavers",
    template: "%s | Bunaavika",
  },
  description: "Discover handcrafted sarees from India's finest weaving traditions. Banarasi, Kanjivaram, Chanderi, Maheshwari & more. Authenticity guaranteed, weaver-direct pricing.",
  keywords: [
    "saree", "sari", "banarasi silk", "kanjivaram", "chanderi", "maheshwari", 
    "handloom saree", "bridal saree", "festival saree", "cotton silk saree",
    "indian ethnic wear", "traditional saree", "weaver direct", "gi tag saree"
  ],
  authors: [{ name: "Bunaavika" }],
  creator: "Bunaavika",
  publisher: "Bunaavika",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://bunaavika.com",
    siteName: "Bunaavika",
    title: "Bunaavika | Handcrafted Sarees from India's Finest Weavers",
    description: "Discover handcrafted sarees from India's finest weaving traditions. Authenticity guaranteed, weaver-direct pricing.",
    images: [
      {
        url: "/images/og-bunaavika.jpg",
        width: 1200,
        height: 630,
        alt: "Bunaavika - Traditional roots, modern experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bunaavika | Handcrafted Sarees",
    description: "Traditional roots, modern experience. Handcrafted sarees from India's finest weavers.",
    images: ["/images/og-bunaavika.jpg"],
    creator: "@bunaavika",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${spaceGrotesk.variable} ${inter.variable} ${notoSansDevanagari.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className="min-h-full flex flex-col bg-neutral-cream text-primary">
        {children}
      </body>
    </html>
  );
}
