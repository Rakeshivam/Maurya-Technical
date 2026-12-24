import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

function getSiteBaseUrl(): URL {
  const rawUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "http://localhost:3000";

  const normalized =
    rawUrl.startsWith("http://") || rawUrl.startsWith("https://")
      ? rawUrl
      : `https://${rawUrl}`;

  return new URL(normalized);
}

const siteTitle =
  "Maurya Technical Private Limited | Software Training, CAD/CAM & Placements — Lucknow";
const siteDescription =
  "MCA & MSME registered engineering training institute in Alambagh, Lucknow. 45-Day & 6-Month industrial training, CAD/CAM, VLSI, Civil BIM & 500+ hiring partners.";

export const metadata: Metadata = {
  metadataBase: getSiteBaseUrl(),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: "/images/logo.webp",
    apple: "/images/logo.webp",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Maurya Technical Private Limited",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "Maurya Technical Private Limited — Industrial Training, Live Projects & Placements in Lucknow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
