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
  title: "Ceylon Pearl | Authentic Sri Lankan (Ceylon) Cuisine – Nottingham",
  description:
    "Ceylon Pearl Nottingham – authentic Sri Lankan food in Hyson Green/Radford. Rice & curry, hoppers, kottu roti, devilled dishes, string hoppers. Bold spices, coconut, hearty portions. CEYLON PEARL LTD. NG7.",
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
