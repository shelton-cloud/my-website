import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bryanshelton.bio"),
  title: {
    default: "Bryan Shelton | IT & AV Systems Engineer · Tech Lead",
    template: "%s | Bryan Shelton",
  },
  description:
    "Portfolio of Bryan Shelton—IT engineer and AV Engineer III (Tech Lead) on Riot Games' ITAV team, working across SaaS, ProAV, small broadcast systems, automation, and bare-metal K3s in Los Angeles.",
  keywords: [
    "Bryan Shelton",
    "IT Engineer",
    "ITAV",
    "AV Engineer",
    "ProAV",
    "Small Broadcast Systems",
    "Riot Games",
    "Homelab",
    "Kubernetes",
    "Los Angeles",
  ],
  authors: [{ name: "Bryan Shelton" }],
  creator: "Bryan Shelton",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bryanshelton.bio",
    title: "Bryan Shelton | IT & AV Systems Engineer · Tech Lead",
    description:
      "I bring IT engineering to ProAV, racks, and the software that runs them.",
    siteName: "Bryan Shelton",
    images: [
      {
        url: "/bryan-photo.jpg",
        width: 1200,
        height: 630,
        alt: "Bryan Shelton portrait",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bryan Shelton | IT & AV Systems Engineer · Tech Lead",
    description:
      "I bring IT engineering to ProAV, racks, and the software that runs them.",
    images: ["/bryan-photo.jpg"],
  },
  icons: {
    icon: "/bryan-photo.jpg",
    apple: "/bryan-photo.jpg",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.dataset.theme = saved;
    } else {
      document.documentElement.dataset.theme = 'system';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`scroll-smooth ${fraunces.variable} ${instrumentSans.variable} ${ibmPlexMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-paper text-ink antialiased min-h-screen flex flex-col transition-colors duration-200">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <a
          href="#main-heading"
          className="visually-hidden fixed top-3 left-3 z-50 px-4 py-2.5 bg-ink text-paper font-mono text-xs font-semibold uppercase tracking-wider"
        >
          Skip to main content
        </a>
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
