"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ChevronDown, ArrowUpRight, Phone, MessageCircle, MapPin } from "lucide-react";
import { navigationData } from "@/data/navigation";
import { companyData } from "@/data/company";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEnquiry: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
  onOpenEnquiry,
}: MobileMenuProps) {
  const [expandedSubmenu, setExpandedSubmenu] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleSubmenu = (label: string) => {
    setExpandedSubmenu(expandedSubmenu === label ? null : label);
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden animate-in fade-in duration-300">
      {/* Blurred Dark Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Luxury Frosted Glass Drawer */}
      <div
        data-lenis-prevent
        className="fixed inset-y-0 right-0 w-full max-w-sm flex flex-col z-50 overflow-y-auto border-l border-white/12 shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-white"
        style={{
          background: "rgba(18, 14, 12, 0.96)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
        }}
      >
        {/* Drawer Header (Exact Coreo Minimalist Style) */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <Link
            href="/"
            onClick={onClose}
            className="text-base tracking-[0.25em] text-white font-light lowercase hover:text-[#7ac142] transition-colors"
          >
            wintech
          </Link>

          {/* Minimalist Glass Close Button */}
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Editorial Navigation Links */}
        <div className="flex-1 py-6 px-6 space-y-2">
          {navigationData.mainNav.map((item, index) => {
            const hasChildren = item.children && item.children.length > 0;
            const isExpanded = expandedSubmenu === item.label;

            return (
              <div key={item.label} className="border-b border-white/5 pb-2">
                {hasChildren ? (
                  <div>
                    <button
                      onClick={() => toggleSubmenu(item.label)}
                      className="w-full flex items-center justify-between py-2.5 text-left text-base sm:text-lg font-light tracking-wide text-white/90 hover:text-white transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[11px] font-mono text-white/40">
                          0{index + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isExpanded ? "rotate-180 text-[#7ac142]" : "text-white/40"
                        }`}
                      />
                    </button>

                    {/* Smooth Expandable Dropdown */}
                    {isExpanded && (
                      <div className="pl-6 pr-2 py-2 space-y-2 bg-white/5 rounded-2xl my-2 border border-white/8">
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex items-center justify-between px-3 py-1.5 text-xs font-semibold text-[#7ac142] hover:underline"
                        >
                          <span>Explore All {item.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                        {item.children?.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={onClose}
                            className="block px-3 py-1.5 text-xs text-white/70 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-2.5 text-base sm:text-lg font-light tracking-wide text-white/90 hover:text-white transition-colors group"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-[11px] font-mono text-white/40">
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#7ac142] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Minimalist Bottom Actions & Direct Contacts */}
        <div className="p-6 border-t border-white/10 space-y-4 bg-black/40">
          {/* Action 1: Get a Free Quote (Cream Pill Button) */}
          <button
            onClick={() => {
              onClose();
              onOpenEnquiry();
            }}
            className="w-full py-3 px-6 rounded-full bg-[#ede7df] hover:bg-white text-[#1a1a1a] text-xs font-semibold uppercase tracking-wider transition-all duration-200 text-center shadow-md active:scale-95"
          >
            Request a Free Quote
          </button>

          {/* Action 2: Direct WhatsApp Chat */}
          <a
            href={`https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(
              `Hello ${companyData.name} Team, I would like to connect for a consultation.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full py-2.5 px-6 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] text-xs font-medium tracking-wide flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp ({companyData.phoneDisplay})</span>
          </a>

          {/* Direct Contact Details */}
          <div className="pt-2 flex flex-col gap-2 text-xs text-white/60 font-light">
            <a
              href={`tel:${companyData.phone}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#7ac142]" />
              <span>{companyData.phoneDisplay}</span>
            </a>
            <a
              href={companyData.googleMaps.placeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/60 hover:text-white text-[11px] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#7ac142] shrink-0" />
              <span>{companyData.address.street}, {companyData.address.state}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
