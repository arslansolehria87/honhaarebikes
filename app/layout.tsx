import type { Metadata } from "next";
import { Poppins, Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { BreakingTicker } from "@/components/BreakingTicker";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/toaster";
import { CookieBanner } from "@/components/CookieBanner";
import { WhatsAppShareBar } from "@/components/WhatsAppShareBar";
import { SITE_CONFIG } from "@/data/schemes";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default:
      "Honhaar Scholarship 2026 Apply Online | E-Bike Scheme Phase 3 Status Check - Honhaar Ebikes",
    template: "%s | Honhaar Ebikes",
  },
  description:
    "Latest updates on Honhaar Scholarship 2026 apply online and CM Punjab E-Bike Scheme Phase 3 status check, eligibility, dates, and official portal guides.",
  keywords: [
    "Honhaar Scholarship 2026",
    "Honhaar Scholarship Apply Online",
    "CM Punjab E-Bike Scheme",
    "E-Bike Scheme Phase 3",
    "E-Bike Status Check by CNIC",
    "Apni Chhat Apna Ghar",
    "PM Laptop Scheme",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.domain,
    title:
      "Honhaar Scholarship 2026 Apply Online | E-Bike Scheme Phase 3 Status Check",
    description:
      "Honhaar Scholarship 2026 & E-Bike Scheme Phase 3 verified guides, eligibility, and official portal links.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.domain,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.tagline,
    sameAs: [SITE_CONFIG.facebookPage, SITE_CONFIG.youtubeChannel],
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${notoUrdu.variable}`}
    >
      <head>
        <meta
          name="google-adsense-account"
          content="ca-pub-1494273729085816"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1494273729085816"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-gov-text">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Header />
        <BreakingTicker />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppShareBar />
        <CookieBanner />
        <Toaster />
      </body>
    </html>
  );
}
