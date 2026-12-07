import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/common/Container";
import { MotionFrame, MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionFrame";
import { galleryData } from "@/data/gallery";

export default function GalleryPreview() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <Container size="wide">
        {/* Section Header */}
        <MotionFrame variant="rise" className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
              Installation Gallery
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-light">
              Explore our 4-channel CCTV systems, custom home theatre setups, and biometric punching machine installations.
            </p>
          </div>

          <Link
            href="/gallery"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors duration-200 shrink-0 hidden sm:inline-block"
          >
            Explore Gallery
          </Link>
        </MotionFrame>

        {/* 6-Card Grid with Curtain Architectural Frame Reveals */}
        <MotionStaggerGrid staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryData.slice(0, 6).map((item) => (
            <MotionStaggerItem key={item.id} variant="curtain">
              <Link
                href="/gallery"
                className="group relative aspect-4/3 rounded-[24px] overflow-hidden bg-gray-100 shadow-xs hover:shadow-xl transition-all duration-500 block"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] font-medium bg-black/55 text-white backdrop-blur-md border border-white/10 uppercase tracking-wider">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Coreo Frosted Glass Bar at Bottom */}
                <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 px-6 py-4 flex items-center justify-between text-white rounded-b-[24px]">
                  <span className="truncate pr-3 text-base sm:text-lg font-light tracking-wide text-white drop-shadow-sm">{item.title}</span>
                  <span className="shrink-0 text-white/90 font-light text-xs sm:text-sm tracking-[0.15em] uppercase">{item.location}</span>
                </div>
              </Link>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGrid>

        {/* Mobile View All */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/gallery"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs font-medium text-gray-800 transition-colors inline-block"
          >
            Explore All Photos
          </Link>
        </div>
      </Container>
    </section>
  );
}
