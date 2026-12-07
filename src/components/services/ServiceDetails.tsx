"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Shield, Phone, ArrowLeft, ArrowRight, HelpCircle } from "lucide-react";
import Container from "@/components/common/Container";
import EnquiryModal from "@/components/common/EnquiryModal";
import { ServiceItem } from "@/data/services";
import { companyData } from "@/data/company";

interface ServiceDetailsProps {
  service: ServiceItem;
}

export default function ServiceDetails({ service }: ServiceDetailsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="py-12 lg:py-16 bg-white">
      <Container>
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#7ac142] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Solutions</span>
          </Link>
        </div>

        {/* Hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Image and Specs */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden shadow-lg bg-gray-100">
              <Image
                src={service.image}
                alt={service.name}
                fill
                priority
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0d0e10]/90 text-white backdrop-blur-xs">
                  {service.category}
                </span>
              </div>
            </div>

            {/* In-depth Overview */}
            <div className="prose prose-gray max-w-none">
              <h2 className="text-2xl sm:text-3xl font-light text-[#1a1a1a] tracking-tight mb-4">Solution Overview</h2>
              <p className="text-gray-600 font-light leading-relaxed text-base sm:text-lg">
                {service.detailedDescription}
              </p>
            </div>

            {/* Technical Specifications Table */}
            <div className="bg-[#f8f9fa] rounded-2xl p-6 sm:p-8 border border-gray-100">
              <h3 className="text-xl font-light text-[#1a1a1a] tracking-tight mb-5 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#7ac142]" /> Technical Specifications
              </h3>
              <div className="divide-y divide-gray-200">
                {service.specifications.map((spec, idx) => (
                  <div key={idx} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                    <span className="font-semibold text-gray-700">{spec.label}</span>
                    <span className="text-gray-900 font-medium sm:text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-[#0d0e10] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#7ac142]" /> Frequently Asked Questions
                </h3>
                <div className="space-y-3">
                  {service.faqs.map((faq, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-gray-100 shadow-2xs">
                      <h4 className="font-semibold text-gray-900 text-sm">{faq.question}</h4>
                      <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Features, Benefits & Quick Quote Box */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Features Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-md">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7ac142] block mb-1">
                System Highlights
              </span>
              <h3 className="text-xl font-bold text-[#0d0e10] mb-5">Key Features</h3>
              <ul className="space-y-3">
                {service.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-[#7ac142] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
                  Core Business Benefits
                </h4>
                <ul className="space-y-2 text-xs text-gray-600">
                  {service.benefits.map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7ac142] shrink-0 mt-1.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-3 px-5 rounded-lg bg-[#7ac142] hover:bg-[#68a637] text-white font-semibold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span>Request Custom Quotation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${companyData.phone}`}
                  className="w-full py-3 px-5 rounded-lg border border-gray-300 hover:border-[#7ac142] hover:text-[#7ac142] text-gray-800 font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#7ac142]" />
                  <span>Call {companyData.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Quick Assurance Box */}
            <div className="bg-[#f0f9eb] rounded-2xl p-6 border border-[#7ac142]/20 text-xs text-gray-700 space-y-2">
              <div className="font-bold text-[#588e2c] text-sm">{companyData.name} Quality Guarantee</div>
              <p>
                All installations are executed by factory-certified engineers adhering to OEM guidelines, accompanied by genuine manufacturer warranties and 24/7 post-installation support.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <EnquiryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultSubject={service.name}
        category={service.category}
      />
    </div>
  );
}
