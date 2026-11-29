"use client";

import React, { useState } from "react";
import { X, Send, MessageCircle, Phone, Sparkles, CheckCheck, Clock } from "lucide-react";
import { companyData } from "@/data/company";

interface LiveChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LiveChatModal({ isOpen, onClose }: LiveChatModalProps) {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState<
    { sender: "agent" | "user"; text: string; time: string }[]
  >([
    {
      sender: "agent",
      text: "👋 Welcome to D Technologies Live Desk! We engineer 4K CCTV surveillance, Italian gate automation, smart touch home automation, and on-grid solar power plants.",
      time: "Just now",
    },
    {
      sender: "agent",
      text: "How can our engineering team assist your project today? Type your requirement below or tap a quick topic to start a direct live conversation on WhatsApp (+91 82817 23459).",
      time: "Just now",
    },
  ]);

  if (!isOpen) return null;

  const quickPrompts = [
    "📹 4K CCTV Camera Quotation",
    "🚪 Italian Gate Automation Site Survey",
    "☀️ Rooftop Solar Net Metering Assessment",
    "🏡 Smart Touch Home Automation",
    "🔐 Biometric Access & Intercom",
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    // Add user message to state
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInputMessage("");

    // Open WhatsApp directly to 8281723459
    const encoded = encodeURIComponent(
      `Hello D Technologies, I am connecting via Try D-Tech Live Chat regarding:\n"${text}"`
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${encoded}`, "_blank");
  };

  const handleDirectWhatsApp = () => {
    const encoded = encodeURIComponent(
      "Hello D Technologies, I would like to connect with your technical desk for an instant consultation."
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${encoded}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg rounded-[32px] sm:rounded-[36px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.7)] border border-white/15 flex flex-col max-h-[90vh]"
        style={{
          background: "rgba(22, 17, 14, 0.96)",
          backdropFilter: "blur(28px)",
        }}
      >
        {/* Chat Room Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-black/40">
          <div className="flex items-center gap-3">
            {/* Status Avatar */}
            <div className="relative">
              <div className="w-11 h-11 rounded-full bg-[#1e2a17] border border-[#7ac142]/40 flex items-center justify-center text-[#7ac142] shadow-inner">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#25D366] border-2 border-[#16110e] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-semibold text-white tracking-wide">
                  Try D-Tech Live Desk
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30">
                  Online
                </span>
              </div>
              <p className="text-[11px] text-white/60 font-light flex items-center gap-1.5">
                <span>Direct WhatsApp:</span>
                <span className="text-white/90 font-medium">+91 {companyData.phoneDisplay}</span>
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Room Messages Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5 flex-1 min-h-[260px]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-[20px] px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-[#25D366] text-white rounded-br-xs shadow-md font-medium"
                    : "bg-white/10 text-white/90 rounded-bl-xs border border-white/10 font-light"
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-white/40 mt-1 px-1 flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                {msg.time}
                {msg.sender === "user" && <CheckCheck className="w-3 h-3 text-[#25D366]" />}
              </span>
            </div>
          ))}

          {/* Quick Prompts */}
          <div className="pt-2">
            <span className="text-[11px] text-white/50 block mb-2 font-light">
              Tap a topic to chat immediately:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="px-3 py-1.5 rounded-full text-[11px] bg-white/8 hover:bg-white/15 text-white/85 hover:text-white border border-white/10 transition-colors text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Direct WhatsApp Callout Banner */}
        <div className="px-4 py-2.5 bg-black/50 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center shrink-0">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div className="text-[11px] text-white/70">
              Direct line: <span className="font-semibold text-white">+91 82817 23459</span>
            </div>
          </div>

          <a
            href={`tel:${companyData.phone}`}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-medium transition-colors"
          >
            <Phone className="w-3 h-3 text-[#7ac142]" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 sm:p-4 bg-black/60 border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Type your requirement (e.g. 4K CCTV for 4BHK villa)..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-white placeholder-white/40 text-xs sm:text-sm focus:outline-none focus:border-[#25D366]"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center transition-all shrink-0 active:scale-95 shadow-md"
              title="Send to Live WhatsApp Desk"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Big Green Instant WhatsApp Bridge Button */}
          <button
            type="button"
            onClick={handleDirectWhatsApp}
            className="mt-2.5 w-full py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open Direct WhatsApp Live Chat (82817 23459)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
