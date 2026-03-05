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
  title: "Giza | Egyptian Street Food | Nottingham – Kushari, Falafel & Cairo Flavours",
  description:
    "Giza Nottingham – authentic Egyptian street food on Hartley Road. Signature Kushari, falafel, chicken bowls, burgers, munch boxes. Dine-in in our pharaonic space or order on Uber Eats & Deliveroo. 132 Hartley Road NG7 3AQ. Wed–Sun 4–10pm.",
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
