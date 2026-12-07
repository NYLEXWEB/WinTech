import React from "react";
import Image from "next/image";
import { Metadata } from "next";
import {
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  Award,
  Compass,
  Layers,
  Wrench,
  Clock,
} from "lucide-react";
import Container from "@/components/common/Container";
import PageBanner from "@/components/layout/PageBanner";
import SectionHeading from "@/components/common/SectionHeading";
import ContactCTA from "@/components/home/ContactCTA";
import { companyData } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us | WinTech",
  description:
    "Learn about WinTech (4.6★ Google Rated), specializing in 4-Channel CCTV Systems, Home Theatre Packages, and Biometric Punching & Attendance Machines.",
};

export default function AboutPage() {
  const approaches = [
    {
      step: "01",
      title: "On-Site Inspection & Requirement Audit",
      description:
        "We visit your home, shop, or office to map CCTV camera angles, room acoustics for home theatre audio, and staff entry points.",
      icon: Compass,
    },
    {
      step: "02",
      title: "Tailored Package Planning",
      description:
        "Choose clearly structured 4-Channel CCTV kits, 5.1/7.1 speaker layouts, and attendance capacity matched to your budget.",
      icon: Layers,
    },
    {
      step: "03",
      title: "Genuine Branded Hardware",
      description:
        "Every camera, DVR/NVR, AV receiver, speaker pair, and punching terminal is OEM-verified with full serial warranty.",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Concealed & Clean Installation",
      description:
        "Zero hanging messy cables. Our technicians run tidy PVC conduits, oxygen-free audio cables, and neat wall mounts.",
      icon: Wrench,
    },
    {
      step: "05",
      title: "App Sync, Acoustic Tuning & Training",
      description:
        "We calibrate room surround sound, configure mobile CCTV live viewing, and train your staff on attendance Excel exports.",
      icon: Award,
    },
    {
      step: "06",
      title: "Fast Call & WhatsApp Support",
      description:
        "Responsive troubleshooting, periodic health checkups, and reliable warranty replacement service.",
      icon: Clock,
    },
  ];

  return (
    <>
      {/* Page Banner */}
      <PageBanner
        title="Security, Sound & Biometric Solutions Under One Roof"
        subtitle="WinTech combines 4-channel and HD surveillance, immersive home theatre packages, and precise workforce attendance systems with 4.6★ Google-rated service."
        badge="About WinTech"
        breadcrumbs={[{ label: "About Us" }]}
        bgImage="/images/projects/project-commercial.jpg"
      />

      {/* 01. Company Introduction / Who We Are */}
      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                Who We Are
              </span>

              <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight leading-tight">
                Your Trusted Partner for CCTV, Home Cinema & Attendance Hardware
              </h2>

              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                {companyData.name} is committed to making dependable security, theatre-grade home entertainment, and accurate staff attendance simple and accessible for homes, shops, clinics, and offices.
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                Backed by a {companyData.stats.rating.toFixed(1)}★ rating and {companyData.stats.reviewsCount} verified customer reviews on Google, we deliver transparent packages with neat workmanship and friendly ongoing support.
              </p>

              {/* Stats Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7ac142]">
                    {companyData.stats.projectsCompleted}+
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1">Systems Installed</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7ac142]">
                    {companyData.stats.rating.toFixed(1)}★
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1">Google Rating</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7ac142]">
                    {companyData.stats.reviewsCount}
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1">Google Reviews</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
                <Image
                  src="/images/services/service-home-theatre-v2.jpg"
                  alt="WinTech Home Theatre and Security Showcase"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 02. Mission & Vision */}
      <section className="py-20 bg-[#f8f9fa] border-y border-gray-100">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#7ac142]/10 text-[#7ac142] flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                  Our Mission
                </span>
                <h3 className="text-2xl sm:text-3xl font-light text-[#1a1a1a] tracking-tight mb-4 leading-snug">
                  Reliable Technology Backed by Honest Local Service
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                  To protect every family and business with high-clarity CCTV cameras, enrich living rooms with calibrated Dolby Atmos cinema sound, and simplify office HR attendance with zero-error biometric terminals.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500 font-light">
                <CheckCircle2 className="w-4 h-4 text-[#7ac142]" />
                <span>Genuine products with clear package warranties.</span>
              </div>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-[26px] bg-[#0d0e10] text-white border border-gray-800 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#7ac142]/20 text-[#7ac142] flex items-center justify-center mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                  Our Vision
                </span>
                <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight mb-4 leading-snug">
                  Your First Choice Security & Home Cinema Showroom
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                  To serve as the most trusted electronics integration showroom for residential home theatre enthusiasts, shop owners, and growing businesses seeking long-term reliability.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800 flex items-center gap-2 text-xs text-gray-400 font-light">
                <CheckCircle2 className="w-4 h-4 text-[#7ac142]" />
                <span>Clean workmanship and responsive direct support.</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 03. Our Approach / Workflow */}
      <section id="approach" className="py-20 bg-white">
        <Container>
          <SectionHeading
            badge="Our Process"
            title="Six Steps From Demo to Clean Handover"
            subtitle="We make selecting and installing CCTV, home cinema audio, or punching machines effortless."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {approaches.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-2xl bg-[#f8f9fa] border border-gray-100 hover:border-[#7ac142]/40 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-2xl font-extrabold text-[#7ac142] font-mono">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-white text-gray-800 shadow-2xs flex items-center justify-center group-hover:bg-[#7ac142] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-[#0d0e10] group-hover:text-[#7ac142] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 04. Call to Action */}
      <ContactCTA />
    </>
  );
}
