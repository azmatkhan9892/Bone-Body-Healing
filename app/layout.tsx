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
  title: "The Skinologist Nottingham | Glass Skin Facials & Advanced Aesthetics",
  description:
    "The Skinologist Nottingham – medical-grade facials, Glass Skin treatments, anti-wrinkle, fillers, skin boosters, microneedling. Colwick, Nottingham. DM to book.",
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
