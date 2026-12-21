import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://byronuni.github.io/taloscalc"),
  verification: {
    google: "SDmSOb6NMc7qHD7aMaviEuX2sjaQn9iBXpslaeXDMyk",
  },
  title: {
    default: "TalosCalc — Arknights: Endfield Sanity Timer, 120-Pull & Weapon Calculators",
    template: "%s | TalosCalc",
  },
  description:
    "Free browser-side Arknights: Endfield calculators: 120-pull & Oroberyl cost calculator (60,000 Oroberyl = 120 pulls), real-time Sanity timer (7m 12s/pt), and Arsenal Exchange weapon odds.",
  keywords: [
    "how many oroberyl for 120 pulls",
    "how much oroberyl for 120 pulls",
    "arknights endfield 120 pull calculator",
    "arknights endfield oroberyl calculator",
    "arknights endfield sanity timer",
    "arknights endfield sanity calculator",
    "arknights endfield weapon banner calculator",
    "endfield arsenal ticket calculator",
  ],
  openGraph: {
    type: "website",
    siteName: "TalosCalc",
    title: "TalosCalc — Arknights: Endfield Sanity Timer & 120-Pull Calculators",
    description:
      "Fast, browser-side Arknights: Endfield calculators for Sanity recovery, 120-pull Chartered banners, Oroberyl budgets, and Arsenal Exchange weapons.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-talos-bg talos-grid text-slate-100 antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
