"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/common/Container";
import ServiceCard from "@/components/services/ServiceCard";
import EnquiryModal from "@/components/common/EnquiryModal";
import { MotionFrame, MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionFrame";
import { servicesData } from "@/data/services";

export default function ServicesPreview() {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <Container size="wide">
        {/* Section Header (Exact Coreo typography & button layout) */}
        <MotionFrame variant="rise" className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
              Featured Services
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-light">
              4-Channel CCTV security systems, Dolby Atmos home theatre packages, and biometric punching machines.
            </p>
          </div>

          <Link
            href="/services"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors duration-200 shrink-0 hidden sm:inline-block"
          >
            Explore Services
          </Link>
        </MotionFrame>

        {/* Solutions Grid with 3D Card-Tilt Stagger */}
        <div style={{ perspective: "1200px" }}>
          <MotionStaggerGrid staggerDelay={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {servicesData.slice(0, 6).map((service) => (
              <MotionStaggerItem key={service.id} variant="card-tilt">
                <ServiceCard
                  service={service}
                  onEnquire={(name) => setSelectedService(name)}
                />
              </MotionStaggerItem>
            ))}
          </MotionStaggerGrid>
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/services"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs font-medium text-gray-800 transition-colors inline-block"
          >
            Explore All Solutions
          </Link>
        </div>
      </Container>

      <EnquiryModal
        isOpen={!!selectedService}
        onClose={() => setSelectedService(null)}
        defaultSubject={selectedService || "Service Enquiry"}
        category="Service Request"
      />
    </section>
  );
}
