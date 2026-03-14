import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import DemoBanner from "@/components/DemoBanner";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aela Moreau — Photographe d'Art & de Mode | Paris",
  description:
    "Portfolio d'Aela Moreau, photographe d'art et de mode basée à Paris. Portraits, éditoriaux et projets artistiques.",
  openGraph: {
    title: "Aela Moreau — Photographe d'Art & de Mode",
    description:
      "Portfolio d'Aela Moreau, photographe d'art et de mode basée à Paris.",
    url: "https://demo-photo.yupa.dev",
    siteName: "Aela Moreau Photography",
    locale: "fr_FR",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${cormorant.variable} ${manrope.variable} antialiased`}
      >
        <DemoBanner />
        <CustomCursor />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
