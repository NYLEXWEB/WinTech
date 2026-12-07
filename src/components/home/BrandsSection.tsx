"use client";

import React from "react";
import Image from "next/image";
import Container from "@/components/common/Container";
import { MotionFrame } from "@/components/common/MotionFrame";
import { brandsData } from "@/data/brands";

export default function BrandsSection() {
  // Split brands into two distinct sets for dual-row dynamic marquee
  const row1 = brandsData.slice(0, 4);
  const row2 = brandsData.slice(4, 8);

  // Duplicate for seamless 100% infinite CSS loop
  const marqueeRow1 = [...row1, ...row1, ...row1, ...row1];
  const marqueeRow2 = [...row2, ...row2, ...row2, ...row2];

  return (
    <section className="py-20 sm:py-24 bg-white border-t border-gray-100 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#7ac142]/5 rounded-full blur-3xl pointer-events-none" />

      <Container size="wide" className="relative z-10 mb-12">
        {/* Section Header */}
        <MotionFrame variant="rise" className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#f0f9eb] text-[#588e2c] border border-[#7ac142]/30 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7ac142]" />
            Global Partnerships
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight leading-tight">
            Technology Brands & Partners
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-3 font-light leading-relaxed max-w-2xl mx-auto">
            Authorized supply and installation partnerships with leading global manufacturers in CCTV surveillance, biometric attendance, and home cinema audio.
          </p>
        </MotionFrame>
      </Container>

      {/* Infinite Horizontal Loop Marquee Track (Pure Logos Only - No Extra Writings) */}
      <div className="relative w-full overflow-hidden space-y-4 sm:space-y-6">
        {/* Left & Right Smooth Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-20" />

        {/* Row 1: Scrolling Left */}
        <div className="flex animate-marquee gap-4 sm:gap-6">
          {marqueeRow1.map((brand, idx) => (
            <div
              key={`r1-${idx}`}
              className="group h-24 sm:h-28 w-48 sm:w-60 px-6 sm:px-8 py-4 rounded-[22px] sm:rounded-[26px] bg-white border border-gray-100 shadow-2xs hover:shadow-xl hover:border-[#7ac142]/40 transition-all duration-300 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <div className="relative w-full h-12 flex items-center justify-center">
                <Image
                  src={brand.logoImage}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 640px) 190px, 240px"
                  className="object-contain transition-all duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: Scrolling Reverse (Right) */}
        <div className="flex animate-marquee-reverse gap-4 sm:gap-6">
          {marqueeRow2.map((brand, idx) => (
            <div
              key={`r2-${idx}`}
              className="group h-24 sm:h-28 w-48 sm:w-60 px-6 sm:px-8 py-4 rounded-[22px] sm:rounded-[26px] bg-white border border-gray-100 shadow-2xs hover:shadow-xl hover:border-[#7ac142]/40 transition-all duration-300 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <div className="relative w-full h-12 flex items-center justify-center">
                <Image
                  src={brand.logoImage}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 640px) 190px, 240px"
                  className="object-contain transition-all duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
