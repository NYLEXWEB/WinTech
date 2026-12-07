"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, CheckCircle2, PenLine, ExternalLink } from "lucide-react";
import Container from "@/components/common/Container";
import { MotionFrame, MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionFrame";
import { testimonialsData } from "@/data/testimonials";
import { companyData } from "@/data/company";
import WriteReviewModal from "@/components/common/WriteReviewModal";

export default function Testimonials() {
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  return (
    <section className="py-20 sm:py-24 bg-white border-t border-gray-100 relative overflow-hidden">
      <Container size="wide">
        {/* Section Header */}
        <MotionFrame variant="rise" className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-gray-200 shadow-2xs mb-4">
            {/* Google 4-Color G Logo */}
            <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="text-xs font-medium text-gray-700">
              Google Verified Reviews
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
            Customer Stories & Google Reviews
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-3 font-light max-w-xl mx-auto leading-relaxed">
            Authentic feedback from verified homeowners, gated societies, and commercial enterprises.
          </p>
        </MotionFrame>

        {/* Minimalistic Google Summary & "Write a Review" Bar */}
        <MotionFrame variant="scale" delay={0.08} className="max-w-4xl mx-auto mb-12 p-4 sm:p-5 rounded-[24px] bg-[#fafafa] border border-gray-150 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            {/* Google G Emblem */}
            <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 shadow-xs flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            </div>

            <div>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="text-xl sm:text-2xl font-bold text-gray-900">
                  {companyData.stats.rating.toFixed(1)}
                </span>
                <div className="flex items-center text-[#FBBC05]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-800 uppercase tracking-wider hidden sm:inline">
                  EXCELLENT
                </span>
              </div>
              <p className="text-xs text-gray-500 font-light mt-0.5">
                Based on <span className="font-medium text-gray-700">{companyData.stats.reviewsCount} verified Google reviews</span>
              </p>
            </div>
          </div>

          {/* Write a Google Review Button */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-semibold transition-all shadow-xs active:scale-95"
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Write a Review</span>
            </button>
          </div>
        </MotionFrame>

        {/* Minimalistic Google Review Cards Grid */}
        <MotionStaggerGrid staggerDelay={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsData.map((item) => (
            <MotionStaggerItem
              key={item.id}
              variant="rise"
              className="p-6 sm:p-7 rounded-[26px] bg-white border border-gray-150 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:border-[#4285F4]/30"
            >
              <div>
                {/* Reviewer Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-100 border border-gray-200 shrink-0">
                      <Image
                        src={item.avatar}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-semibold text-gray-900 flex items-center gap-1.5 leading-snug">
                        {item.name}
                      </h4>
                      <div className="flex items-center gap-1.5 text-[11px] text-gray-400 font-light">
                        {item.isLocalGuide && (
                          <span className="text-[#e37400] font-medium text-[10px]">
                            ★ Local Guide •
                          </span>
                        )}
                        <span>{item.date}</span>
                      </div>
                    </div>
                  </div>

                  {/* Google G Icon */}
                  <svg className="w-4 h-4 shrink-0 opacity-80" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>

                {/* 5 Google Gold Stars */}
                <div className="flex items-center gap-0.5 text-[#FBBC05] mb-2.5">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                {/* Service Tag */}
                <div className="mb-3">
                  <span className="text-[10px] font-medium text-gray-500 bg-gray-50 border border-gray-150 px-2 py-0.5 rounded-md">
                    {item.projectType}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {item.content}
                </p>
              </div>

              {/* Bottom Verification Note */}
              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-400 font-light">
                <span className="truncate pr-2">{item.companyOrLocation}</span>
                <span className="shrink-0 text-emerald-600 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified
                </span>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGrid>
      </Container>

      {/* Interactive Write Google Review Modal */}
      <WriteReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
      />
    </section>
  );
}
