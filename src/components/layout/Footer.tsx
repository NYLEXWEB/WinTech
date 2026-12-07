import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import Container from "@/components/common/Container";
import { companyData } from "@/data/company";
import { navigationData } from "@/data/navigation";

export default function Footer() {
  return (
    <footer className="bg-[#0d0e10] text-gray-300 pt-16 pb-12 border-t border-white/10">
      <Container size="wide">
        {/* 4-Column Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Bio */}
          <div className="lg:col-span-2 space-y-4">
            {/* Clean Brand Typography */}
            <div className="flex items-center">
              <span className="text-base sm:text-lg tracking-[0.25em] text-white font-light lowercase">
                wintech
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed pr-6">
              {companyData.description}
            </p>

            <div className="pt-2 flex flex-col gap-2.5 text-xs text-gray-400 font-light">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#7ac142] shrink-0 mt-0.5" />
                <span>{companyData.address.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#7ac142] shrink-0" />
                <a href={`tel:${companyData.phone}`} className="hover:text-white transition-colors">
                  {companyData.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#7ac142] shrink-0" />
                <span>{companyData.email}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              {navigationData.footerNav.services.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">
              Hardware
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              {navigationData.footerNav.products.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              {navigationData.footerNav.company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {navigationData.footerNav.support.slice(0, 2).map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-gray-500">
          <div>
            © {new Date().getFullYear()} {companyData.name}. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gray-400">
              <CheckCircle className="w-3.5 h-3.5 text-[#7ac142]" /> {companyData.stats.rating}★ Google Rated ({companyData.stats.reviewsCount} Reviews)
            </span>
            <Link href="/contact" className="hover:text-gray-300">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-gray-300">
              Terms
            </Link>
            <Link href="/sitemap.xml" className="hover:text-gray-300">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
