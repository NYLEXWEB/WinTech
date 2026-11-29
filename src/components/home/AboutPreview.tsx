import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Wrench, Clock, Users } from "lucide-react";
import Container from "@/components/common/Container";
import { companyData } from "@/data/company";

export default function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with Coreo Rounded Corners & Frosted Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-4/3 rounded-[26px] overflow-hidden shadow-xl bg-gray-100">
              <Image
                src="/images/projects/project-commercial.jpg"
                alt="D Technologies Engineering Consultation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Frosted Glass Bottom Overlay */}
              <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between text-white rounded-b-[26px]">
                <div>
                  <span className="text-xl font-bold text-white block">
                    {companyData.stats.yearsInBusiness}+ Years of Excellence
                  </span>
                  <span className="text-xs text-white/80 font-light">
                    Trusted by 1,200+ property owners in South India
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-[#7ac142] block">
                    {companyData.stats.projectsCompleted}+
                  </span>
                  <span className="text-[11px] text-white/70 uppercase tracking-wider font-light">
                    Projects Done
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Text */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                About D Technologies
              </span>
              <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight leading-tight">
                Everything You Need Under One Roof
              </h2>
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
              We bridge the gap between heavy-duty electrical engineering and refined architectural aesthetics. From 4K CCTV surveillance to Italian gate motors and high-yield rooftop solar plants, our systems are built for enduring reliability and effortless smartphone control.
            </p>

            {/* 4 Clean Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">OEM Direct Hardware</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">100% genuine factory warranty.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <Wrench className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">In-House Technicians</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Concealed conduits & precision cabling.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">4-Hour SLA Support</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Rapid on-site emergency service.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <Users className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">Turnkey Net Metering</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Complete EB liaising for solar.</p>
                </div>
              </div>
            </div>

            {/* Pill Link Button */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors"
              >
                <span>Discover Our Approach</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
