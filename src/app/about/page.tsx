import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  ShieldCheck,
  Target,
  Eye,
  CheckCircle2,
  Users,
  Award,
  Zap,
  ArrowRight,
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
  title: "About Us | D TECHNOLOGIES",
  description:
    "Learn about D Technologies, South India's trusted systems integrator for 4K electronic security, smart home automation, Italian gate motors, and on-grid solar power plants.",
};

export default function AboutPage() {
  const approaches = [
    {
      step: "01",
      title: "Comprehensive Site Survey",
      description:
        "Our engineers visit your property to evaluate physical sightlines, wiring pathways, shadow profiles for solar, and entry gate mechanical dynamics.",
      icon: Compass,
    },
    {
      step: "02",
      title: "Custom Engineering Architecture",
      description:
        "We design detailed CAD layouts, network bandwidth calculations, power consumption schematics, and zero-blindspot coverage maps.",
      icon: Layers,
    },
    {
      step: "03",
      title: "Direct OEM Sourcing",
      description:
        "Every single hardware component is sourced directly from certified global brands (Hikvision, Dahua, Beninca, Somfy, Tata Power Solar).",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Clean Conduit & Cable Dressing",
      description:
        "No exposed loose wires. Our in-house technicians execute concealed conduits, weather-rated outdoor junction boxes, and professional rack dressing.",
      icon: Wrench,
    },
    {
      step: "05",
      title: "Testing, Certification & Handover",
      description:
        "Rigorous stress-testing of alarms, battery backups, video bitrates, and motor limits. Complete user training on mobile apps and touchpads.",
      icon: Award,
    },
    {
      step: "06",
      title: "Proactive 24/7 AMC Support",
      description:
        "Continuous peace of mind with 4-hour emergency on-site response, regular lens cleaning, and firmware security updates.",
      icon: Clock,
    },
  ];

  return (
    <>
      {/* Page Banner */}
      <PageBanner
        title="Engineering Trust, Security & Sustainable Automation"
        subtitle="D Technologies is dedicated to protecting families, securing high-value assets, and powering modern sustainable living across South India."
        badge="About D Technologies"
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
                South India&apos;s Leading Specialist in Integrated Property Technologies
              </h2>

              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                Founded with engineering excellence, {companyData.name} has grown from a specialized security systems installer into a premier, multi-disciplinary technology integration firm. We bridge the gap between heavy-duty engineering and modern luxury convenience.
              </p>

              <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                Unlike generic consumer retailers or fragmented contractors, we treat electronic security, automatic entrances, smart home ecosystems, and rooftop solar power as an unified, synchronized infrastructure.
              </p>

              {/* Stats Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7ac142]">
                    {companyData.stats.yearsInBusiness}+
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1">Years Operating</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7ac142]">
                    {companyData.stats.projectsCompleted}+
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1">Sites Delivered</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#7ac142]">
                    {companyData.stats.rating}★
                  </div>
                  <div className="text-xs text-gray-500 font-medium mt-1">Client Rating</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
                <Image
                  src="/images/projects/project-villa.jpg"
                  alt="D Technologies Engineers at work"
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
                  Uncompromising Protection Through Engineering Excellence
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                  To empower residential and commercial property owners across South India with certified, zero-compromise electronic surveillance, automated convenience, and clean solar energy through reliable hardware, transparent pricing, and world-class post-installation service.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-500 font-light">
                <CheckCircle2 className="w-4 h-4 text-[#7ac142]" />
                <span>Zero compromise on component authenticity and safety standards.</span>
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
                  Setting the Benchmark for Smart & Sustainable Infrastructure
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                  To be South India&apos;s most recognized and respected technology integration brand, acknowledged by architects, builders, and property owners for our flawless technical precision, customer-centric support, and sustainable green energy leadership.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-800 flex items-center gap-2 text-xs text-gray-400 font-light">
                <CheckCircle2 className="w-4 h-4 text-[#7ac142]" />
                <span>Enabling net-zero energy buildings with smart automated security.</span>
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
            title="A Systematic Six-Stage Engineering Methodology"
            subtitle="We eliminate trial-and-error through rigorous site planning, precision installation, and dependable warranty support."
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
