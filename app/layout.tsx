import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { site, areas } from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title:
    "Dr. Yusra Arif — Home-Visit Physiotherapist (OMPT) in Dubai | DHA Licensed",
  description:
    "DHA-licensed physiotherapist with a Masters in Orthopedic Manual Therapy. Home-visit physiotherapy across Dubai — manual therapy, sports & post-operative rehab, dry needling. Book a consultation on WhatsApp.",
  keywords: [
    "home physiotherapy Dubai",
    "physiotherapist Dubai",
    "manual therapy Dubai",
    "sports injury rehab Dubai",
    "post operative rehabilitation",
    "dry needling Dubai",
    "DHA licensed physiotherapist",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dr. Yusra Arif — Home-Visit Physiotherapist (OMPT) in Dubai",
    description:
      "DHA-licensed physiotherapy & home-visit rehab across Dubai. Book a consultation on WhatsApp.",
    url: site.siteUrl,
    siteName: "Dr. Yusra Arif Physiotherapy",
    type: "website",
    locale: "en_AE",
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Dr. Yusra Arif — Home-Visit Physiotherapy",
  description:
    "DHA-licensed physiotherapist offering home-visit physiotherapy across Dubai: orthopedic manual therapy, sports and post-operative rehabilitation, dry needling and chronic pain management.",
  url: site.siteUrl,
  medicalSpecialty: "Physiotherapy",
  areaServed: areas.map((a) => ({
    "@type": "Place",
    name: `${a}, Dubai`,
  })),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  founder: {
    "@type": "Person",
    name: "Dr. Yusra Arif",
    jobTitle: "Physiotherapist (Masters in Orthopedic Manual Therapy)",
    alumniOf: "Riphah International University",
  },
  availableService: [
    "Orthopedic & Manual Therapy",
    "Sports Injury Rehabilitation",
    "Post-Operative Rehabilitation",
    "Chronic Pain Management",
    "Dry Needling & Kinesiology Taping",
    "Home Visit Physiotherapy",
  ].map((name) => ({ "@type": "MedicalProcedure", name })),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
