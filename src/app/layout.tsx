import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/config";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ALTIVE — Estúdio digital | Websites e experiências digitais",
    template: "%s | ALTIVE",
  },
  description:
    "Criamos websites, landing pages e experiências digitais que transformam a presença online das empresas. Estúdio digital em Portugal.",
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "ALTIVE",
    title: "ALTIVE — O digital pode levar o seu negócio mais longe.",
    description:
      "Websites, landing pages, redesign e experiências digitais à medida, pensados para gerar contactos.",
  },
  // Protótipo: não indexar até ao lançamento oficial.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fafaf8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-PT" className={geist.variable}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
