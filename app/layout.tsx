import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { getPublicSettings } from "@/lib/site-settings";
import SiteChrome from "@/components/SiteChrome";
import { Toaster } from "@/components/ui/sonner";
import { Fraunces, Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: `https://${site.domain}`,
    siteName: site.name,
    locale: "en_PK",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getPublicSettings();

  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-ink antialiased">
        <SiteChrome settings={settings}>{children}</SiteChrome>
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
