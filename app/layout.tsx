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
  title: "Bone & Body Healing | Injury Recovery, Massage & Therapy – Long Eaton Nottingham",
  description:
    "Bone & Body Healing – wellness and therapy clinic in Long Eaton Nottingham. Thai massage, sports massage, cupping, injury recovery. BSc Sport & Exercise. Book via Fresha or 07501 082923.",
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
