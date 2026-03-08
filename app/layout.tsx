import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cormorant",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Toton Beauty Clinic | Beauty & Aesthetics – Toton, Beeston Nottingham",
  description:
    "Toton Beauty Clinic – beauty and aesthetics on Stapleford Lane, Toton Beeston Nottingham NG9. Botox, fillers, Radiesse, facials, microneedling, pedicures. Free consultations. Book via Fresha or 07584 245963.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-cream text-charcoal/90">
        <Header />
        {children}
      </body>
    </html>
  );
}
