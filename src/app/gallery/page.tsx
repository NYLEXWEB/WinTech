import React from "react";
import { Metadata } from "next";
import Container from "@/components/common/Container";
import PageBanner from "@/components/layout/PageBanner";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Installation Gallery | D TECHNOLOGIES",
  description:
    "Browse real-world project photographs of CCTV installations, biometric turnstiles, Italian sliding gate motors, smart home switchboards, and rooftop solar arrays.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        title="Project Workmanship & Field Gallery"
        subtitle="Explore verified photographs from our installations across luxury villas, corporate office parks, and industrial plants."
        badge="Real Installations"
        breadcrumbs={[{ label: "Gallery" }]}
        bgImage="/images/projects/project-tower.jpg"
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
