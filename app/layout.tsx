import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yusra Arif — Physiotherapist (OMPT) | Home Visits & Consultations in Dubai",
  description:
    "Dr. Yusra Arif — DHA-licensed Physiotherapist (Masters in Orthopedic Manual Therapy). Home-visit physiotherapy, sports & post-op rehab, manual therapy and dry needling in Dubai. Book a consultation on WhatsApp.",
  keywords: [
    "physiotherapist Dubai",
    "home physiotherapy Dubai",
    "manual therapy",
    "sports rehab",
    "post operative rehab",
    "dry needling",
    "DHA licensed physiotherapist",
  ],
  openGraph: {
    title: "Yusra Arif — Physiotherapist (OMPT) in Dubai",
    description:
      "DHA-licensed physiotherapy & home-visit rehab in Dubai. Book a consultation on WhatsApp.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
