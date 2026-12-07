"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { ServiceItem } from "@/data/services";
import { companyData } from "@/data/company";
import QuickLikeModal from "@/components/common/QuickLikeModal";

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
  onEnquire?: (serviceName: string) => void;
}

export default function ServiceCard({
  service,
  onEnquire,
}: ServiceCardProps) {
  const [liked, setLiked] = useState(false);
  const [isLikeModalOpen, setIsLikeModalOpen] = useState(false);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextState = !liked;
    setLiked(nextState);
    if (nextState) {
      setIsLikeModalOpen(true);
    }
  };

  // Helper specs for the bottom right pill row (like "3 BED 4 BATH 209 SQM" in Coreo)
  const quickSpecs = [
    service.specifications[0]?.value.split(",")[0] || "4K Ultra HD",
    service.specifications[1]?.value.split(",")[0] || "Starlight Night",
    service.specifications[2]?.value.split(",")[0] || "AI Detection",
  ];

  return (
    <>
      <div className="group relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#14100e] border border-white/10 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col justify-between h-full">
        {/* Full Image Container - Coreo Editorial Proportions */}
        <div className="relative aspect-[4/4.8] sm:aspect-[4/4.7] min-h-[420px] sm:min-h-[460px] w-full overflow-hidden bg-gray-900">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />

          {/* Soft Bottom-Only Vignette (Ensures full image brightness while keeping text legible) */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 to-transparent pointer-events-none" />

          {/* Top Left: Category Pill Badge (Like "APARTMENT" / "VILLA" in Coreo) */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold bg-[#1a1614]/70 text-white backdrop-blur-md border border-white/15 uppercase tracking-wider shadow-sm">
              {service.badge || service.category}
            </span>
          </div>

          {/* Top Right: Like (Heart) Button with Quick Enquiry Pop-up trigger */}
          <button
            onClick={handleLikeClick}
            type="button"
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white transition-all shadow-md active:scale-90"
            title={liked ? "Saved to favorites" : "Save to favorites"}
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                liked
                  ? "text-red-500 fill-red-500"
                  : "text-white hover:text-red-400"
              }`}
            />
          </button>

          {/* Floating Frosted Glass Bottom Overlay (Exact Coreo signature from Screenshot) */}
          <div
            className="absolute bottom-3 left-3 right-3 p-3.5 sm:p-4 rounded-[20px] border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300"
            style={{
              background: "rgba(24, 18, 14, 0.52)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          >
            {/* Row 1: Subtitle & Quick Contact Circle Buttons */}
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] sm:text-xs text-white/80 font-light tracking-wide truncate pr-2">
                {service.category} • Enterprise Grade
              </span>

              {/* Call & WhatsApp Quick Buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={`tel:${companyData.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors shadow-xs"
                  title="Direct Call"
                >
                  <Phone className="w-3 h-3" />
                </a>

                <a
                  href={`https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${companyData.name}, I am interested in ${service.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors shadow-xs"
                  title="WhatsApp Enquiry"
                >
                  <MessageCircle className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Row 2: Prominent Title & Specs Metrics */}
            <div className="flex items-baseline justify-between gap-2 mb-2.5">
              <h3 className="text-base sm:text-lg font-normal text-white tracking-tight truncate drop-shadow-sm">
                {service.name}
              </h3>

              {/* Specs Metrics (Like "3 BED 4 BATH 209 SQM" in Coreo) */}
              <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-white/75 font-light tracking-wider uppercase shrink-0">
                <span>{quickSpecs[0].slice(0, 10)}</span>
                <span className="text-white/30">•</span>
                <span>{quickSpecs[1].slice(0, 10)}</span>
              </div>
            </div>

            {/* Row 3: Action Buttons (Learn More & Enquire) */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-white/90 hover:text-[#7ac142] transition-colors group/btn"
              >
                <span>Learn More</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={() => onEnquire && onEnquire(service.name)}
                className="px-4 py-1.5 rounded-full bg-[#ede7df] hover:bg-white text-[#1a1a1a] text-xs font-semibold tracking-wide shadow-xs transition-all active:scale-95"
              >
                Enquire
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Pop-up Enquiry Modal Triggered by Heart / Like Click */}
      <QuickLikeModal
        isOpen={isLikeModalOpen}
        onClose={() => setIsLikeModalOpen(false)}
        itemName={service.name}
        itemCategory={service.category}
        itemImage={service.image}
      />
    </>
  );
}
