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
  title: "Amen Habesha Restaurant | Authentic Ethiopian & Habesha Cuisine – Nottingham",
  description:
    "Amen Habesha Cuisine Nottingham – authentic Ethiopian & Eritrean food on Long Row. Injera platters, wats, kitfo, vegan options. Communal dining, big portions. 48 Long Row NG1 6JB. Reservations +44 7463 060322.",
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
