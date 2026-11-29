"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";
import { companyData } from "@/data/company";

export default function Hero() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<"security" | "automation" | "solar">("security");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSector, setSelectedSector] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeCategory === "security") {
      router.push(`/services?category=security-systems`);
    } else if (activeCategory === "automation") {
      router.push(`/services?category=automation-solutions`);
    } else {
      router.push(`/services?category=solar-energy`);
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 overflow-hidden">
      {/* Full-bleed Luxury Penthouse Background (Exact visual from Screenshot 1) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Luxury Architectural Interior with Sunset Skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Warm twilight tinted darkening overlay matching Coreo aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/85" />
      </div>

      {/* Hero Headline & Floating Capsule */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center mt-auto mb-7 sm:mb-9 space-y-4 sm:space-y-5">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.15]">
          Choreographing Your Technology Needs
        </h1>

        {/* Floating Capsule - Direct WhatsApp Live Chat to 82817 23459 */}
        <div className="flex justify-center">
          <a
            href={`https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(
              "Hello D Technologies, I would like to connect for a live consultation."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-[#201815]/75 hover:bg-[#201815]/90 backdrop-blur-md border border-[#62b938] shadow-[0_0_14px_rgba(98,185,56,0.35)] text-white text-xs sm:text-sm font-medium transition-all duration-200 group hover:scale-[1.02] active:scale-95"
            title="Chat directly on WhatsApp (+91 82817 23459)"
          >
            <span className="w-5 h-5 rounded-full bg-[#62b938] flex items-center justify-center text-white shadow-xs">
              <svg className="w-2.5 h-2.5 text-white fill-current" viewBox="0 0 24 24">
                <rect x="3" y="9" width="3" height="6" rx="1.5" />
                <rect x="8.5" y="5" width="3" height="14" rx="1.5" />
                <rect x="14" y="3" width="3" height="18" rx="1.5" />
                <rect x="19.5" y="8" width="3" height="8" rx="1.5" />
              </svg>
            </span>
            <span className="font-light tracking-wide text-white/95">Try D-Tech</span>
          </a>
        </div>
      </div>

      {/* Floating Frosted Glass Search & Filter Widget (100% Exact Coreo Proportions & Size from Reference) */}
      <div className="relative z-10 max-w-[820px] w-full mx-auto px-4 sm:px-6 mb-8">
        <div
          className="rounded-[36px] sm:rounded-[46px] p-5 sm:p-7 pt-5 sm:pt-6 pb-6 sm:pb-7 shadow-[0_24px_60px_rgba(0,0,0,0.55)] border border-white/12"
          style={{
            background: "rgba(30, 24, 20, 0.52)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
          }}
        >
          {/* Centered Segmented Category Tabs Capsule */}
          <div className="flex justify-center mb-4 sm:mb-5">
            <div className="inline-flex items-center rounded-full bg-black/40 backdrop-blur-md p-1 border border-white/12 shadow-inner">
              <button
                type="button"
                onClick={() => setActiveCategory("security")}
                className={`px-6 sm:px-7 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === "security"
                    ? "bg-[#ede7df] text-[#1a1a1a] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white font-light"
                }`}
              >
                Security
              </button>

              {activeCategory !== "security" && activeCategory !== "automation" && (
                <span className="h-3.5 w-px bg-white/15 mx-0.5" />
              )}

              <button
                type="button"
                onClick={() => setActiveCategory("automation")}
                className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === "automation"
                    ? "bg-[#ede7df] text-[#1a1a1a] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white font-light"
                }`}
              >
                Automation
              </button>

              {activeCategory !== "automation" && activeCategory !== "solar" && (
                <span className="h-3.5 w-px bg-white/15 mx-0.5" />
              )}

              <button
                type="button"
                onClick={() => setActiveCategory("solar")}
                className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === "solar"
                    ? "bg-[#ede7df] text-[#1a1a1a] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white font-light"
                }`}
              >
                Solar Energy
              </button>
            </div>
          </div>

          {/* Continuous Capsule Search Bar Row */}
          <form
            onSubmit={handleSearch}
            className="rounded-[28px] md:rounded-full bg-black/45 backdrop-blur-md border border-white/12 p-1.5 flex flex-col md:flex-row items-stretch md:items-center shadow-inner relative"
          >
            {/* Search Input (Left) */}
            <div className="flex-1 flex items-center min-w-0 px-3 sm:px-4 py-2 sm:py-2.5">
              <Search className="w-4 h-4 text-white/50 shrink-0 mr-3" strokeWidth={1.75} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeCategory === "security"
                    ? "Search 4K CCTV, biometrics, intercom..."
                    : activeCategory === "automation"
                    ? "Search sliding gates, smart lighting..."
                    : "Search 5kW, 10kW rooftop solar plants..."
                }
                className="w-full bg-transparent text-white placeholder-white/40 text-xs sm:text-sm font-light focus:outline-none"
              />
            </div>

            {/* Subtle Divider Line 1 */}
            <div className="hidden md:block h-6 w-px bg-white/15 shrink-0 mx-1" />

            {/* Dropdown 1: System Type */}
            <div className="relative flex items-center border-t md:border-t-0 border-white/10 md:border-transparent py-2 md:py-0 px-3 sm:px-4 shrink-0">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="bg-transparent text-white/85 text-xs sm:text-sm font-light focus:outline-none appearance-none cursor-pointer pr-6 w-full md:w-auto"
              >
                <option value="" className="bg-[#1a1614] text-white">System Type</option>
                {activeCategory === "security" && (
                  <>
                    <option value="cctv" className="bg-[#1a1614] text-white">4K CCTV Cameras</option>
                    <option value="intercom" className="bg-[#1a1614] text-white">IP Video Door Phone</option>
                    <option value="access" className="bg-[#1a1614] text-white">Biometric Access</option>
                    <option value="alarm" className="bg-[#1a1614] text-white">Intruder Alarms</option>
                  </>
                )}
                {activeCategory === "automation" && (
                  <>
                    <option value="gate" className="bg-[#1a1614] text-white">Sliding Gate Motors</option>
                    <option value="barrier" className="bg-[#1a1614] text-white">Boom Barriers</option>
                    <option value="home" className="bg-[#1a1614] text-white">Smart Touch Switches</option>
                  </>
                )}
                {activeCategory === "solar" && (
                  <>
                    <option value="solar-res" className="bg-[#1a1614] text-white">Residential 3kW-10kW</option>
                    <option value="solar-comm" className="bg-[#1a1614] text-white">Commercial 25kW-100kW</option>
                  </>
                )}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-white/50 pointer-events-none absolute right-3 sm:right-4" strokeWidth={1.75} />
            </div>

            {/* Subtle Divider Line 2 */}
            <div className="hidden md:block h-6 w-px bg-white/15 shrink-0 mx-1" />

            {/* Dropdown 2: Application / Sector */}
            <div className="relative flex items-center border-t md:border-t-0 border-white/10 md:border-transparent py-2 md:py-0 px-3 sm:px-4 shrink-0">
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="bg-transparent text-white/85 text-xs sm:text-sm font-light focus:outline-none appearance-none cursor-pointer pr-6 w-full md:w-auto"
              >
                <option value="" className="bg-[#1a1614] text-white">Sector</option>
                <option value="villa" className="bg-[#1a1614] text-white">Luxury Villa</option>
                <option value="commercial" className="bg-[#1a1614] text-white">Commercial</option>
                <option value="industrial" className="bg-[#1a1614] text-white">Industrial</option>
                <option value="community" className="bg-[#1a1614] text-white">Gated Society</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-white/50 pointer-events-none absolute right-3 sm:right-4" strokeWidth={1.75} />
            </div>

            {/* Search Cream Button (Far Right inside Capsule) */}
            <button
              type="submit"
              className="rounded-full px-7 sm:px-8 py-2.5 sm:py-3 bg-[#ede7df] hover:bg-white text-[#1a1a1a] text-xs sm:text-sm font-semibold tracking-wide transition-all duration-200 text-center shadow-md active:scale-95 shrink-0 mt-1 md:mt-0"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
