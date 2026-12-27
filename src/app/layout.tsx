import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Great_Vibes,
  Noto_Nastaliq_Urdu,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-urdu",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

function getSiteUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "") ||
    "https://shoeb-weds-aiyesha.wedding";

  return configured.replace(/\/+$/, "");
}

const siteUrl = getSiteUrl();
const ogImageUrl = `${siteUrl}/images/og-thumbnail-walima.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Shoeb & Aiyesha — Dawat-e-Walima Invitation",
  description:
    "A digital invitation for the Dawat-e-Walima of Shoeb Khan & Aiyesha Siddiqua on Sunday, 31 January 2027 at Jivdani Shaadi Ground.",
  openGraph: {
    url: siteUrl,
    siteName: "Shoeb & Aiyesha Walima Invitation",
    locale: "en_IN",
    title: "Shoeb & Aiyesha — Dawat-e-Walima Invitation",
    description:
      "A digital invitation for the Dawat-e-Walima of Shoeb Khan & Aiyesha Siddiqua on Sunday, 31 January 2027 at Jivdani Shaadi Ground.",
    images: [
      {
        url: ogImageUrl,
        ...(siteUrl.startsWith("https://") ? { secureUrl: ogImageUrl } : {}),
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Dawat-e-Walima Invitation - Shoeb & Aiyesha",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shoeb & Aiyesha — Dawat-e-Walima Invitation",
    description:
      "Dawat-e-Walima: Sunday, 31 January 2027 | Jivdani Shaadi Ground",
    images: [ogImageUrl],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#243A2D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${greatVibes.variable} ${notoNastaliqUrdu.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F8F3E8] text-[#302E27] font-sans antialiased selection:bg-[#B58B35]/20 selection:text-[#243A2D] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
