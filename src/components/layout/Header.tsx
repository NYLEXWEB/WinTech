"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import MobileMenu from "./MobileMenu";
import EnquiryModal from "@/components/common/EnquiryModal";
import { companyData } from "@/data/company";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-[#0d0e10]/90 backdrop-blur-xl border-b border-white/10 shadow-xl"
            : "py-5 bg-gradient-to-b from-black/80 via-black/40 to-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo - Minimalist Clean Typography */}
          <Link href="/" className="group cursor-pointer flex items-center py-1">
            <span className="text-sm sm:text-base tracking-[0.25em] text-white font-light lowercase group-hover:text-[#7ac142] transition-colors">
              d technologies
            </span>
          </Link>

          {/* Center Floating Pill Navigation Bar (Exact Coreo dark glass capsule) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 px-6 py-2.5 rounded-full coreo-glass-nav shadow-lg">
            <Link
              href="/"
              className={`px-3 py-1 text-xs xl:text-sm font-medium tracking-wide transition-colors ${
                pathname === "/" ? "text-white font-semibold" : "text-white/75 hover:text-white"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3 py-1 text-xs xl:text-sm font-medium tracking-wide transition-colors ${
                pathname === "/about" ? "text-white font-semibold" : "text-white/75 hover:text-white"
              }`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <Link
                href="/services"
                className={`flex items-center gap-1 px-3 py-1 text-xs xl:text-sm font-medium tracking-wide transition-colors ${
                  pathname.startsWith("/services") ? "text-white font-semibold" : "text-white/75 hover:text-white"
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-3 h-3 text-white/60 group-hover:rotate-180 transition-transform duration-200" />
              </Link>

              {servicesDropdown && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-[#151210]/95 backdrop-blur-2xl rounded-2xl p-2.5 border border-white/15 shadow-2xl space-y-1">
                    <Link
                      href="/services/cctv-installation"
                      className="block p-2 rounded-xl hover:bg-white/10 text-white transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">4K CCTV Installation</div>
                      <div className="text-[10px] text-gray-400">Night vision & AI perimeter analytics</div>
                    </Link>
                    <Link
                      href="/services/gate-automation"
                      className="block p-2 rounded-xl hover:bg-white/10 text-white transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">Gate Automation</div>
                      <div className="text-[10px] text-gray-400">Italian sliding & swing gate motors</div>
                    </Link>
                    <Link
                      href="/services/home-automation"
                      className="block p-2 rounded-xl hover:bg-white/10 text-white transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">Home Automation</div>
                      <div className="text-[10px] text-gray-400">Touch glass panels & smart living</div>
                    </Link>
                    <Link
                      href="/services/solar-power-plants"
                      className="block p-2 rounded-xl hover:bg-white/10 text-white transition-colors"
                    >
                      <div className="text-xs font-semibold text-white">Grid-Tied Solar Power</div>
                      <div className="text-[10px] text-gray-400">Rooftop net metering plants</div>
                    </Link>
                    <Link
                      href="/services"
                      className="block p-2 rounded-xl bg-white/5 hover:bg-[#7ac142] text-center text-xs font-semibold text-white transition-colors mt-1"
                    >
                      View All 7 Solutions →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setProductsDropdown(true)}
              onMouseLeave={() => setProductsDropdown(false)}
            >
              <Link
                href="/products"
                className={`flex items-center gap-1 px-3 py-1 text-xs xl:text-sm font-medium tracking-wide transition-colors ${
                  pathname.startsWith("/products") ? "text-white font-semibold" : "text-white/75 hover:text-white"
                }`}
              >
                <span>Products</span>
                <ChevronDown className="w-3 h-3 text-white/60 group-hover:rotate-180 transition-transform duration-200" />
              </Link>

              {productsDropdown && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="bg-[#151210]/95 backdrop-blur-2xl rounded-2xl p-2.5 border border-white/15 shadow-2xl space-y-1">
                    <Link
                      href="/products?category=cctv-cameras"
                      className="block p-2 rounded-xl hover:bg-white/10 text-xs font-medium text-white transition-colors"
                    >
                      4K CCTV Cameras
                    </Link>
                    <Link
                      href="/products?category=gate-automation-equipment"
                      className="block p-2 rounded-xl hover:bg-white/10 text-xs font-medium text-white transition-colors"
                    >
                      Gate Motors & Barriers
                    </Link>
                    <Link
                      href="/products?category=home-automation-devices"
                      className="block p-2 rounded-xl hover:bg-white/10 text-xs font-medium text-white transition-colors"
                    >
                      Smart Touch Switches
                    </Link>
                    <Link
                      href="/products?category=solar-panels"
                      className="block p-2 rounded-xl hover:bg-white/10 text-xs font-medium text-white transition-colors"
                    >
                      Mono Solar Panels & Inverters
                    </Link>
                    <Link
                      href="/products"
                      className="block p-2 rounded-xl bg-white/5 hover:bg-[#7ac142] text-center text-xs font-semibold text-white transition-colors mt-1"
                    >
                      All Hardware Catalogue →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/#projects"
              className="px-3 py-1 text-xs xl:text-sm font-medium tracking-wide text-white/75 hover:text-white transition-colors"
            >
              Projects
            </Link>

            <Link
              href="/gallery"
              className={`px-3 py-1 text-xs xl:text-sm font-medium tracking-wide transition-colors ${
                pathname === "/gallery" ? "text-white font-semibold" : "text-white/75 hover:text-white"
              }`}
            >
              Gallery
            </Link>
          </nav>

          {/* Right Action: Contact Pill Button (Exact Coreo outline style) */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="px-6 py-2 rounded-full border border-white/40 hover:border-white text-white text-xs font-medium tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-200"
            >
              Contact
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 rounded-full text-white hover:bg-white/10 lg:hidden transition-colors"
              aria-label="Toggle Navigation"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenEnquiry={() => setIsEnquiryModalOpen(true)}
      />

      {/* Quick Quote Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />
    </>
  );
}
