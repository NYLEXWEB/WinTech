import type { Metadata } from "next";
import { Montserrat, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import SmoothScroll from "@/components/common/SmoothScroll";
import { companyData } from "@/data/company";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "WinTech | CCTV Systems, Home Theatre Packages & Biometric Attendance Machines",
    template: "%s | WinTech",
  },
  description:
    "WinTech (4.6★ Google Rated) specializes in 4-Channel CCTV Systems, HD/4K surveillance cameras, custom 5.1/7.1 Dolby Atmos Home Theatre packages, and biometric punching & attendance machines.",
  keywords: [
    "WinTech Thodupuzha",
    "CCTV Camera Installation Thodupuzha",
    "4 Channel CCTV Package",
    "Home Theatre Packages Kerala",
    "Biometric Punching Machine",
    "Attendance Marking Systems",
    "Dolby Atmos Home Cinema",
    "Video Door Phone",
  ],
  authors: [{ name: "WinTech Team" }],
  openGraph: {
    title: "WinTech – CCTV Systems, Home Theatre Packages & Attendance Machines",
    description:
      "Turnkey 4-Channel CCTV security kits, custom Home Theatre cinema setups, and biometric fingerprint & face attendance terminals.",
    url: "https://wintechsystems.in",
    siteName: "WinTech",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": companyData.name,
    "legalName": companyData.legalName,
    "url": "https://wintechsystems.in",
    "telephone": companyData.phone,
    "email": companyData.email,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": companyData.stats.rating.toString(),
      "reviewCount": companyData.stats.reviewsCount.toString(),
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": companyData.address.street,
      "addressLocality": companyData.address.city,
      "addressRegion": companyData.address.state,
      "postalCode": companyData.address.postalCode,
      "addressCountry": "IN",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": companyData.googleMaps.latitude,
      "longitude": companyData.googleMaps.longitude,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "19:30",
      },
    ],
    "priceRange": "$$",
  };

  return (
    <html lang="en" className={`${montserrat.variable} ${outfit.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-gray-900 selection:bg-[#7ac142] selection:text-white">
        <SmoothScroll>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
