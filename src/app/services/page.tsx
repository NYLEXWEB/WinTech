"use client";

import React, { useState } from "react";
import { Metadata } from "next";
import { Shield, Cpu, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import Container from "@/components/common/Container";
import PageBanner from "@/components/layout/PageBanner";
import SectionHeading from "@/components/common/SectionHeading";
import ServiceCard from "@/components/services/ServiceCard";
import EnquiryModal from "@/components/common/EnquiryModal";
import ContactCTA from "@/components/home/ContactCTA";
import { servicesData, ServiceItem } from "@/data/services";

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedEnquiry, setSelectedEnquiry] = useState<string | null>(null);

  const categories = [
    { label: "All Solutions", key: "all" },
    { label: "Security Systems", key: "security-systems", icon: Shield },
    { label: "Automation Solutions", key: "automation-solutions", icon: Cpu },
    { label: "Solar Energy", key: "solar-energy", icon: Zap },
  ];

  const filteredServices =
    activeTab === "all"
      ? servicesData
      : servicesData.filter((s) => s.categorySlug === activeTab);

  return (
    <>
      <PageBanner
        title="Complete Technology, Security & Automation Solutions"
        subtitle="Explore our seven core specialized engineering practices designed for residential villas, enterprise facilities, and industrial complexes."
        badge="Our Services"
        breadcrumbs={[{ label: "Services" }]}
        bgImage="/images/services/service-cctv.jpg"
      />

      <section className="py-20 bg-white">
        <Container>
          {/* Category Filter Navigation */}
          <div className="flex items-center justify-center flex-wrap gap-3 mb-14">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                  activeTab === cat.key
                    ? "bg-[#7ac142] text-white shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.icon && <cat.icon className="w-4 h-4" />}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onEnquire={(name) => setSelectedEnquiry(name)}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Structured Category Breakdowns */}
      <section className="py-16 bg-[#f8f9fa] border-t border-gray-100">
        <Container>
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center">
              <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                Engineering Assurance
              </span>
              <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight leading-tight">
                Why D Technologies Services Stand Apart
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#f0f9eb] text-[#588e2c] flex items-center justify-center font-bold mb-4">
                  01
                </div>
                <h3 className="font-bold text-sm text-[#0d0e10]">Concealed Wiring Standard</h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  No ugly open wires or dangling cables. All electrical conduits and network runs are neatly routed and labeled.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#f0f9eb] text-[#588e2c] flex items-center justify-center font-bold mb-4">
                  02
                </div>
                <h3 className="font-bold text-sm text-[#0d0e10]">Direct Factory Warranty</h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Genuine OEM replacement backing with full serial number tracking and zero counterfeit risks.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
                <div className="w-10 h-10 rounded-lg bg-[#f0f9eb] text-[#588e2c] flex items-center justify-center font-bold mb-4">
                  03
                </div>
                <h3 className="font-bold text-sm text-[#0d0e10]">Scheduled Preventive AMC</h3>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                  Comprehensive Annual Maintenance Contracts with quarterly health checks and emergency breakdown response.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <ContactCTA />

      {/* Modal */}
      <EnquiryModal
        isOpen={!!selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        defaultSubject={selectedEnquiry || "Service Enquiry"}
        category="Service Request"
      />
    </>
  );
}
