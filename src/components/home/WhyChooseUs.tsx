import React from "react";
import { ShieldCheck, Award, Wrench, Clock, Headphones, Volume2 } from "lucide-react";
import Container from "@/components/common/Container";
import { MotionFrame, MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionFrame";
import { companyData } from "@/data/company";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: "Genuine OEM Surveillance Hardware",
      description:
        "Authorized supply for Hikvision, Dahua, CP PLUS, and eSSL hardware backed by official manufacturer warranty.",
    },
    {
      icon: Volume2,
      title: "Tuned Acoustic Home Cinema",
      description:
        "Bespoke 5.1 & 7.1 Dolby Atmos speaker calibration and acoustic room setup tailored to your exact living or theatre hall.",
    },
    {
      icon: Wrench,
      title: "Concealed & Clean Installation",
      description:
        "Neat conduit piping, hidden speaker wiring, and tidy DVR/NVR box placement so your walls stay spotless.",
    },
    {
      icon: Award,
      title: `${companyData.stats.rating.toFixed(1)}★ Google Rated Trust (${companyData.stats.reviewsCount} Reviews)`,
      description:
        "Backed by dozens of verified 5-star reviews from homeowners, retail shops, offices, and institutions.",
    },
    {
      icon: Clock,
      title: "Ready Software & Mobile Setup",
      description:
        "Smartphone CCTV viewing apps and attendance Excel payroll software fully configured and demonstrated at handover.",
    },
    {
      icon: Headphones,
      title: "Direct Call & WhatsApp Assistance",
      description:
        "Instant customer support via phone and WhatsApp for quotes, troubleshooting, and scheduled AMC service.",
    },
  ];

  return (
    <section className="py-20 bg-[#0d0e10] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,193,66,0.08),transparent_50%)]" />

      <Container size="wide" className="relative z-10">
        {/* Header */}
        <MotionFrame variant="rise" className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
            Why {companyData.name}
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Trusted Security, Audio & Biometric Craftsmanship
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light leading-relaxed">
            Delivering verified hardware quality, transparent package pricing, and attentive after-sales service.
          </p>
        </MotionFrame>

        {/* 6 Coreo Glass Cards with Scale Stagger */}
        <MotionStaggerGrid staggerDelay={0.08} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <MotionStaggerItem
                key={idx}
                variant="scale"
                className="coreo-glass-card rounded-[26px] p-8 hover:border-[#7ac142]/40 transition-all duration-300 group hover:-translate-y-1 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-[#7ac142] flex items-center justify-center mb-6 group-hover:bg-[#7ac142] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#7ac142] transition-colors mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                    {reason.description}
                  </p>
                </div>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGrid>
      </Container>
    </section>
  );
}
