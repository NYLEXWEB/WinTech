"use client";

import React from "react";
import Image from "next/image";
import { X, CheckCircle2, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { ProductItem } from "@/data/products";
import { companyData } from "@/data/company";

interface ProductDetailsModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onEnquire: (product: ProductItem) => void;
}

export default function ProductDetailsModal({
  product,
  onClose,
  onEnquire,
}: ProductDetailsModalProps) {
  if (!product) return null;

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${companyData.name}, I am inquiring about "${product.name}" (${product.brand} - ${product.category}). Please share pricing and availability.`
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden border border-gray-150 flex flex-col max-h-[90vh]">
        {/* Modal Header (Warm Luxury Dark Glass Style) */}
        <div
          className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between text-white"
          style={{
            background: "rgba(22, 17, 14, 0.96)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#7ac142]/20 text-[#7ac142] border border-[#7ac142]/35 uppercase tracking-wider">
              {product.brand}
            </span>
            <span className="text-xs text-white/60 font-light uppercase tracking-[0.2em]">
              {product.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div data-lenis-prevent className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Image with high-end rounded corners */}
            <div className="relative aspect-4/3 rounded-[24px] overflow-hidden bg-gray-50 border border-gray-150 shadow-inner">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Title & Description with Large Slim Editorial Typography */}
            <div>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#588e2c] block mb-1">
                Verified OEM Specification
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#1a1a1a] tracking-tight leading-[1.2]">
                {product.name}
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                {product.shortDescription}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-light text-emerald-800 bg-[#f0f9eb] px-3.5 py-2 rounded-full border border-[#7ac142]/30">
                <ShieldCheck className="w-4 h-4 text-[#7ac142] shrink-0" />
                <span>Genuine OEM Warranty & Factory Support</span>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="bg-[#fafafa] rounded-[24px] p-5 sm:p-6 border border-gray-150">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1a1a] mb-4">
              Technical Specifications
            </h4>
            <div className="divide-y divide-gray-200/70">
              {product.specifications.map((spec, idx) => (
                <div
                  key={idx}
                  className="py-2.5 flex items-center justify-between text-xs sm:text-sm"
                >
                  <span className="text-gray-500 font-light">{spec.label}</span>
                  <span className="text-gray-900 font-medium text-right pl-3">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features & Highlights */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1a1a1a] mb-3">
              Features & Engineering Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-xs text-gray-600 font-light bg-gray-50/80 px-3 py-2 rounded-xl border border-gray-100"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7ac142] shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer with Coreo Pill Buttons */}
        <div className="p-4 sm:p-5 border-t border-gray-100 bg-[#fafafa] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-full text-xs font-medium text-gray-600 hover:text-gray-900 transition-colors order-2 sm:order-1"
          >
            Close
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto order-1 sm:order-2">
            <button
              onClick={handleWhatsApp}
              className="py-2.5 px-4 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onEnquire(product);
              }}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-full bg-[#1a1a1a] hover:bg-black text-white text-xs sm:text-sm font-semibold tracking-wide shadow-md transition-all active:scale-95 inline-flex items-center justify-center gap-2"
            >
              <span>Enquire for Pricing</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#7ac142]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
