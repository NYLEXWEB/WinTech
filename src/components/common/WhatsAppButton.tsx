"use client";

import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { companyData } from "@/data/company";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(
      message || `Hello ${companyData.name} Team, I would like to get product details and a quote.`
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${encoded}`, "_blank");
    setMessage("");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Popover */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 rounded-2xl bg-white shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          <div className="bg-[#0d0e10] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#7ac142] flex items-center justify-center font-bold text-white text-lg">
                  W
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
              </div>
              <div>
                <h4 className="font-semibold text-sm">{companyData.name} Helpdesk</h4>
                <p className="text-xs text-emerald-400 font-medium">Online • Instant WhatsApp Reply</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors p-1"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-4 bg-[#f8f9fa] space-y-3 text-xs sm:text-sm">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-xs border border-gray-100 max-w-[85%] text-gray-700">
              👋 Hi there! Need quick details on 4-Channel CCTV Kits, Home Theatre Packages, or Punching Machines?
            </div>
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-xs border border-gray-100 max-w-[85%] text-gray-700">
              Type your message below to connect directly with our team on WhatsApp!
            </div>
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your requirement..."
              className="flex-1 px-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-200 focus:outline-none focus:border-[#7ac142]"
            />
            <button
              type="submit"
              className="bg-[#25D366] hover:bg-[#20ba59] text-white p-2.5 rounded-lg transition-colors flex items-center justify-center"
              title="Send on WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label={`Chat with ${companyData.name} on WhatsApp`}
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-300" />
        </span>
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="font-semibold text-sm hidden sm:inline">WhatsApp Us</span>
      </button>
    </div>
  );
}
