"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";
import Container from "@/components/common/Container";
import EnquiryModal from "@/components/common/EnquiryModal";
import { MotionFrame } from "@/components/common/MotionFrame";
import { companyData } from "@/data/company";

export default function ContactCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="relative py-24 sm:py-32 bg-[#0d0e10] overflow-hidden text-white">
      {/* Background Architectural Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury Architecture"
          fill
          className="object-cover opacity-25 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e10] via-[#0d0e10]/85 to-[#0d0e10]" />
      </div>

      <Container size="wide" className="relative z-10">
        <MotionFrame variant="scale" className="coreo-glass-card rounded-[32px] p-8 sm:p-16 max-w-4xl mx-auto text-center shadow-2xl border border-white/15">
          <span className="text-xs uppercase font-medium tracking-[0.25em] text-[#7ac142] block mb-3">
            Get a Quote
          </span>

          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Ready to Upgrade Your Security & Home Theatre?
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-gray-300 max-w-xl mx-auto font-light leading-relaxed">
            Whether you need a complete 4-Channel CCTV package, a custom Dolby Atmos home theatre setup, or biometric attendance & punching machines, WinTech is ready to assist.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center items-center">
            {/* Cream Pill Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#f5f0eb] hover:bg-white text-[#1a1a1a] text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md active:scale-95 inline-flex items-center justify-center gap-2"
            >
              <span>Schedule Free Site Survey</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Pill Outline Button */}
            <a
              href={`tel:${companyData.phone}`}
              className="w-full sm:w-auto px-7 py-3 rounded-full border border-white/40 hover:border-white text-white text-xs sm:text-sm font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#7ac142]" />
              <span>{companyData.phoneDisplay}</span>
            </a>

            {/* WhatsApp Pill */}
            <a
              href={companyData.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-medium transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </MotionFrame>
      </Container>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultSubject="CCTV, Home Theatre & Attendance Consultation"
        category="Quick Quote"
      />
    </section>
  );
}
