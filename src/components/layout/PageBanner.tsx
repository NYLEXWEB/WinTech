import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Container from "@/components/common/Container";
import { MotionFrame } from "@/components/common/MotionFrame";

interface PageBannerProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs: { label: string; href?: string }[];
  bgImage?: string;
}

export default function PageBanner({
  title,
  subtitle,
  badge,
  breadcrumbs,
  bgImage = "/images/hero/hero-bg.jpg",
}: PageBannerProps) {
  return (
    <div className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 bg-[#0d0e10] overflow-hidden">
      {/* Background with Coreo twilight architectural styling */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-luminosity scale-105"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#0d0e10]/80 to-[#0d0e10]" />

      <Container size="wide" className="relative z-10">
        <MotionFrame variant="rise">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-4 font-light" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-white transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#7ac142] font-medium">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {badge && (
          <span className="inline-block text-xs uppercase tracking-[0.2em] font-medium text-[#7ac142] mb-3">
            {badge}
          </span>
        )}

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-tight max-w-4xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-xs sm:text-sm text-gray-300 max-w-2xl font-light leading-relaxed">
            {subtitle}
          </p>
        )}
        </MotionFrame>
      </Container>
    </div>
  );
}
