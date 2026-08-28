// app/layout.tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { WatermarkBadge } from "@/components/ui/WatermarkBadge";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DANIYAL'S GALLERY | Premium Wedding Photography",
  description:
    "Luxury wedding photography studio capturing timeless moments. Professional wedding, mehndi, barat, and walima coverage with cinematic storytelling.",
  openGraph: {
    title: "DANIYAL'S GALLERY | Capturing Memories That Last Forever",
    description:
      "Premium wedding photography studio specializing in cinematic wedding coverage, drone shots, and luxury albums.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DANIYAL'S GALLERY | Premium Wedding Photography",
    description:
      "Capturing Memories That Last Forever. Luxury wedding photography studio.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <WatermarkBadge />
      </body>
    </html>
  );
}