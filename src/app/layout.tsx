import type { Metadata } from "next";
import { Montserrat, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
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
    default: "D TECHNOLOGIES | Electronic Security, Home Automation & Solar Energy Systems",
    template: "%s | D TECHNOLOGIES",
  },
  description:
    "Leading technology systems integrator in South India specializing in 4K CCTV surveillance, IP video door phones, biometric access control, gate automation, smart home automation, and on-grid rooftop solar power plants.",
  keywords: [
    "CCTV Camera Installation Palakkad",
    "Security Systems Kerala",
    "Home Automation Kerala",
    "Gate Automation Motors",
    "Biometric Access Control",
    "Grid Tied Solar Power Plants",
    "Video Door Phone Intercom",
    "D Technologies",
  ],
  authors: [{ name: "D Technologies Team" }],
  openGraph: {
    title: "D TECHNOLOGIES – Security, Automation & Solar Solutions",
    description:
      "Enterprise electronic security, Italian gate motors, luxury smart home automation, and rooftop solar power plants.",
    url: "https://dtechnologies.in",
    siteName: "D Technologies",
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
    "url": "https://dtechnologies.in",
    "telephone": companyData.phone,
    "email": companyData.email,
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
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday"],
        "opens": "09:30",
        "closes": "17:30",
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
