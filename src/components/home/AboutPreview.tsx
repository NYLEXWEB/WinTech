import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Wrench, Clock, Volume2 } from "lucide-react";
import Container from "@/components/common/Container";
import { MotionFrame, MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionFrame";
import { companyData } from "@/data/company";

export default function AboutPreview() {
  return (
    <section className="py-20 bg-white">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image with Coreo Rounded Corners & Frosted Badge */}
          <MotionFrame variant="curtain" className="lg:col-span-6 relative">
            <div className="relative aspect-4/3 rounded-[26px] overflow-hidden shadow-xl bg-gray-100">
              <Image
                src="/images/projects/project-commercial.jpg"
                alt="WinTech CCTV, Home Theatre and Biometric Showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Frosted Glass Bottom Overlay */}
              <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between text-white rounded-b-[26px]">
                <div>
                  <span className="text-xl font-bold text-white block">
                    {companyData.stats.rating.toFixed(1)}★ Google Rated
                  </span>
                  <span className="text-xs text-white/80 font-light">
                    Based on {companyData.stats.reviewsCount} verified customer reviews
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-[#7ac142] block">
                    {companyData.stats.projectsCompleted}+
                  </span>
                  <span className="text-[11px] text-white/70 uppercase tracking-wider font-light">
                    Installations
                  </span>
                </div>
              </div>
            </div>
          </MotionFrame>

          {/* Right Column: Editorial Text */}
          <MotionFrame variant="slide-right" className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                About {companyData.name}
              </span>
              <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight leading-tight">
                Your 24/7 Security & Electronics Specialist
              </h2>
            </div>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
              We deliver complete electronic security, entertainment audio, and workforce automation solutions tailored for homes, retail shops, and corporate offices. From turnkey 4-channel CCTV packages to Dolby Atmos home theatres and biometric punching machines, every installation combines reliable hardware with clean finishes.
            </p>

            {/* 4 Clean Pills */}
            <MotionStaggerGrid staggerDelay={0.07} className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <MotionStaggerItem variant="rise" className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">4-Channel & 4K CCTV</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Turnkey HD kits & mobile live view.</p>
                </div>
              </MotionStaggerItem>

              <MotionStaggerItem variant="rise" className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <Volume2 className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">Home Theatre Packages</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Dolby Atmos audio & 4K cinema rooms.</p>
                </div>
              </MotionStaggerItem>

              <MotionStaggerItem variant="rise" className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <Wrench className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">Attendance & Punching</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Face & fingerprint payroll sync.</p>
                </div>
              </MotionStaggerItem>

              <MotionStaggerItem variant="rise" className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#7ac142] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-gray-900">Instant Support</h4>
                  <p className="text-[11px] text-gray-500 mt-0.5 font-light">Quick WhatsApp & direct phone help.</p>
                </div>
              </MotionStaggerItem>
            </MotionStaggerGrid>

            {/* Pill Link Button */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors"
              >
                <span>Discover WinTech</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </MotionFrame>
        </div>
      </Container>
    </section>
  );
}
