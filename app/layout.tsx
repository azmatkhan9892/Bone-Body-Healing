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
  title: "Saint Beauty Clinic | Aesthetic & Beauty Clinic, Mapperley Nottingham",
  description:
    "Saint Beauty Clinic Nottingham – medical-grade aesthetics, fat freezing, injectables, skin boosters, BBL. GPhC-registered. Mapperley Top. Book via Instagram or Fresha.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="font-sans antialiased bg-offwhite text-charcoal/90">
        <Header />
        {children}
      </body>
    </html>
  );
}
