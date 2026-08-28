import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LogoSplash } from "@/components/LogoSplash";
import { CookieBanner } from "@/components/CookieBanner";
import { ConsentAnalytics } from "@/components/ConsentAnalytics";
import { WhatsAppQuickActions } from "@/components/WhatsAppQuickActions";
import { company } from "@/data/company";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} | Mühendislik, Mimarlık, İnşaat`,
    template: `%s | ${company.name}`,
  },
  description: company.aboutShort,
  applicationName: company.name,
  icons: {
    icon: [
      { url: "/erkam-tab-icon.png", type: "image/png", sizes: "64x64" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  other: {
    "msapplication-TileImage": "/erkam-tab-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${manrope.variable} ${cormorant.variable} h-full`}>
      <body className="grain min-h-full flex flex-col bg-background text-foreground antialiased">
        <LogoSplash />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
        <ConsentAnalytics />
        <WhatsAppQuickActions />
      </body>
    </html>
  );
}
