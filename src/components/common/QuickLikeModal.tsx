"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Heart, Phone, Send, CheckCircle2, MessageCircle } from "lucide-react";
import { companyData } from "@/data/company";

interface QuickLikeModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemCategory?: string;
  itemImage?: string;
}

export default function QuickLikeModal({
  isOpen,
  onClose,
  itemName,
  itemCategory = "Featured Solution",
  itemImage,
}: QuickLikeModalProps) {
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) {
      setError("Please enter your phone number or email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ${companyData.name}, I liked "${itemName}" (${itemCategory}) on your website. Please share specifications and quotation.`
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl border border-white/15 text-white"
        style={{
          background: "rgba(26, 20, 16, 0.94)",
          backdropFilter: "blur(24px)",
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header with Heart Badge */}
        <div className="p-6 pb-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7ac142]">
              Saved To Favorites
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-light text-white tracking-tight leading-snug">
            Interested in {itemName}?
          </h3>
          <p className="text-xs text-white/60 font-light mt-1">
            Leave your contact details for an instant quotation & free on-site engineering assessment.
          </p>
        </div>

        {/* Body */}
        <div className="p-6 pt-0">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#7ac142]/20 text-[#7ac142] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-medium text-white">Enquiry Received!</h4>
              <p className="text-xs text-white/70 max-w-xs mx-auto leading-relaxed">
                Thank you. Our engineering specialist will reach out to you within 15 minutes regarding{" "}
                <span className="text-white font-medium">{itemName}</span>.
              </p>
              <div className="pt-3 flex gap-2 justify-center">
                <button
                  onClick={handleWhatsApp}
                  className="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 mt-1">
              <div>
                <input
                  type="text"
                  placeholder="Your Name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142]"
                />
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Phone Number or Email *"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142]"
                />
                {error && <p className="text-[11px] text-red-400 mt-1 pl-1">{error}</p>}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-5 rounded-full bg-[#ede7df] hover:bg-white text-[#1a1a1a] text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Enquiry</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="py-2.5 px-4 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
