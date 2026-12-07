"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Phone, Mail, MessageCircle, Send } from "lucide-react";
import { companyData } from "@/data/company";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSubject?: string;
  category?: string;
}

export default function EnquiryModal({
  isOpen,
  onClose,
  defaultSubject = "General Service & Product Enquiry",
  category = "CCTV & Home Theatre",
}: EnquiryModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultSubject,
    location: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Please provide your name and contact phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `*New Website Enquiry*\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nRequirement: ${formData.service}\nLocation: ${formData.location}\nNotes: ${formData.message}`
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden border border-gray-150">
        {/* Header (Warm Luxury Dark Glass Style) */}
        <div
          className="p-6 border-b border-white/10 text-white flex items-center justify-between"
          style={{
            background: "rgba(22, 17, 14, 0.96)",
            backdropFilter: "blur(20px)",
          }}
        >
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#7ac142]/20 text-[#7ac142] border border-[#7ac142]/35 text-[11px] font-semibold uppercase tracking-wider mb-2">
              {category}
            </div>
            <h3 className="text-2xl sm:text-3xl font-light text-white tracking-tight leading-tight">
              Request a Free Quote
            </h3>
            <p className="text-xs text-white/60 font-light mt-1">
              Direct technical consultation & on-site engineering assessment
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#7ac142]/20 text-[#7ac142] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-light text-gray-900 tracking-tight">
                Thank You, {formData.name}!
              </h4>
              <p className="text-xs text-gray-500 font-light max-w-sm mx-auto leading-relaxed">
                Your enquiry for <span className="font-medium text-gray-900">{formData.service}</span> has been received. Our senior engineer will contact you shortly.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row gap-2.5 justify-center">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold tracking-wide transition-all shadow-md inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Forward to WhatsApp</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && (
                <div className="p-2.5 text-xs bg-red-50 text-red-600 border border-red-200 rounded-xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Phone / Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 95263 XXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    System / Solution
                  </label>
                  <input
                    type="text"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Project City / Area
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Thodupuzha, Kerala"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Specific Requirements
                </label>
                <textarea
                  rows={2}
                  placeholder="Tell us about camera channels, room size for home theatre, or staff count..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm rounded-xl border border-gray-200 focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142] resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs text-gray-500 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#1a1a1a] hover:bg-black text-white text-xs sm:text-sm font-semibold tracking-wide shadow-md transition-all active:scale-95 flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5 text-[#7ac142]" />
                  <span>Submit Enquiry</span>
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400 font-light">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-[#7ac142]" /> {companyData.phoneDisplay}
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3 h-3 text-[#7ac142]" /> {companyData.salesEmail}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
