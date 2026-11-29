import React from "react";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import ProductsPreview from "@/components/home/ProductsPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import GalleryPreview from "@/components/home/GalleryPreview";
import BrandsSection from "@/components/home/BrandsSection";
import Testimonials from "@/components/home/Testimonials";
import GoogleMap from "@/components/home/GoogleMap";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      {/* 01. Hero Section */}
      <Hero />

      {/* 02. About D Technologies */}
      <AboutPreview />

      {/* 03. Featured Services */}
      <ServicesPreview />

      {/* 04. Featured Products Catalogue */}
      <ProductsPreview />

      {/* 05. Why Choose Us */}
      <WhyChooseUs />

      {/* 06. Our Projects */}
      <ProjectsPreview />

      {/* 07. Image Gallery Preview */}
      <GalleryPreview />

      {/* 08. Technology Brands & Partners */}
      <BrandsSection />

      {/* 09. Customer Testimonials */}
      <Testimonials />

      {/* 10. Google Maps Location */}
      <GoogleMap />

      {/* 11. Contact / Get a Quote CTA */}
      <ContactCTA />
    </>
  );
}
