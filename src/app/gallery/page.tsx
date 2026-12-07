import React from "react";
import { Metadata } from "next";
import Container from "@/components/common/Container";
import PageBanner from "@/components/layout/PageBanner";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Installation & Home Theatre Gallery | WinTech",
  description:
    "Browse real installations of 4-Channel CCTV camera packages, custom 5.1/7.1 Home Theatre lounges, and biometric punching & attendance machines by WinTech.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="CCTV, Home Theatre & Office Installations Gallery"
        subtitle="Explore photographs showcasing our 4-channel CCTV systems, luxury home cinema speaker setups, and office punching terminals."
        badge="WinTech Showcase"
        breadcrumbs={[{ label: "Gallery" }]}
        bgImage="/images/services/service-home-theatre-v2.jpg"
      />

      <section className="py-20 bg-white">
        <Container>
          <GalleryGrid />
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
