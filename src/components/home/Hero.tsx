"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { companyData } from "@/data/company";

export default function Hero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<"cctv" | "cinema" | "attendance">("cctv");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedSector, setSelectedSector] = useState("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0px", "60px"]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeCategory === "cctv") {
      router.push(`/services?category=cctv-systems`);
    } else if (activeCategory === "cinema") {
      router.push(`/services?category=home-theatre`);
    } else {
      router.push(`/services?category=attendance-security`);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 overflow-hidden"
    >
      {/* Full-bleed Luxury Architectural Background with Smooth Scroll Parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ opacity: 0.4, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.02 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Luxury Architectural Interior with Smart Security and Cinema Systems"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Warm twilight tinted darkening overlay matching Coreo aesthetic */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/85" />
      </motion.div>

      {/* Hero Headline & Floating Capsule */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center mt-auto mb-7 sm:mb-9 space-y-4 sm:space-y-5"
      >
        <motion.h1
          initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-[1.15]"
        >
          Securing Homes, Offices & Cinema Spaces
        </motion.h1>

        {/* Floating Capsule - Direct WhatsApp Live Chat */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <a
            href={`https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(
              `Hello ${companyData.name} Team, I would like to connect for a product & service consultation.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-[#201815]/75 hover:bg-[#201815]/90 backdrop-blur-md border border-[#62b938] shadow-[0_0_14px_rgba(98,185,56,0.35)] text-white text-xs sm:text-sm font-medium transition-all duration-200 group hover:scale-[1.02] active:scale-95"
            title={`Chat directly on WhatsApp (${companyData.phoneDisplay})`}
          >
            <span className="w-5 h-5 rounded-full bg-[#62b938] flex items-center justify-center text-white shadow-xs">
              <svg className="w-2.5 h-2.5 text-white fill-current" viewBox="0 0 24 24">
                <rect x="3" y="9" width="3" height="6" rx="1.5" />
                <rect x="8.5" y="5" width="3" height="14" rx="1.5" />
                <rect x="14" y="3" width="3" height="18" rx="1.5" />
                <rect x="19.5" y="8" width="3" height="8" rx="1.5" />
              </svg>
            </span>
            <span className="font-light tracking-wide text-white/95">Try WinTech</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Frosted Glass Search & Filter Widget (Exact Coreo Proportions) */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-[820px] w-full mx-auto px-4 sm:px-6 mb-8"
      >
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
                onClick={() => setActiveCategory("cctv")}
                className={`px-5 sm:px-7 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === "cctv"
                    ? "bg-[#ede7df] text-[#1a1a1a] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white font-light"
                }`}
              >
                CCTV Systems
              </button>

              {activeCategory !== "cctv" && activeCategory !== "cinema" && (
                <span className="h-3.5 w-px bg-white/15 mx-0.5" />
              )}

              <button
                type="button"
                onClick={() => setActiveCategory("cinema")}
                className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === "cinema"
                    ? "bg-[#ede7df] text-[#1a1a1a] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white font-light"
                }`}
              >
                Home Theatre
              </button>

              {activeCategory !== "cinema" && activeCategory !== "attendance" && (
                <span className="h-3.5 w-px bg-white/15 mx-0.5" />
              )}

              <button
                type="button"
                onClick={() => setActiveCategory("attendance")}
                className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm tracking-wide transition-all duration-200 ${
                  activeCategory === "attendance"
                    ? "bg-[#ede7df] text-[#1a1a1a] font-semibold shadow-xs"
                    : "text-white/80 hover:text-white font-light"
                }`}
              >
                Punching Machines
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
                  activeCategory === "cctv"
                    ? "Search 4-Channel CCTV kits, ColorVu cameras..."
                    : activeCategory === "cinema"
                    ? "Search 5.1.2 Dolby Atmos, 4K projectors..."
                    : "Search face attendance, fingerprint punching..."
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
                {activeCategory === "cctv" && (
                  <>
                    <option value="4ch" className="bg-[#1a1614] text-white">4-Channel CCTV Kit</option>
                    <option value="4k" className="bg-[#1a1614] text-white">4K ColorVu Cameras</option>
                    <option value="nvr" className="bg-[#1a1614] text-white">8CH / 16CH NVR</option>
                    <option value="vdp" className="bg-[#1a1614] text-white">Video Door Phone</option>
                  </>
                )}
                {activeCategory === "cinema" && (
                  <>
                    <option value="512" className="bg-[#1a1614] text-white">5.1.2 Dolby Atmos</option>
                    <option value="71" className="bg-[#1a1614] text-white">7.1 Luxury Cinema</option>
                    <option value="proj" className="bg-[#1a1614] text-white">4K Laser Projector</option>
                  </>
                )}
                {activeCategory === "attendance" && (
                  <>
                    <option value="face" className="bg-[#1a1614] text-white">Face Recognition Terminal</option>
                    <option value="finger" className="bg-[#1a1614] text-white">Fingerprint Punching</option>
                    <option value="rfid" className="bg-[#1a1614] text-white">RFID Time & Access</option>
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
                <option value="home" className="bg-[#1a1614] text-white">Home / Villa</option>
                <option value="shop" className="bg-[#1a1614] text-white">Shop / Showroom</option>
                <option value="office" className="bg-[#1a1614] text-white">Corporate Office</option>
                <option value="clinic" className="bg-[#1a1614] text-white">Clinic / Institution</option>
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
      </motion.div>
    </section>
  );
}
