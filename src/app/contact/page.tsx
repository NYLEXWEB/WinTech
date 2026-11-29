"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Navigation,
} from "lucide-react";
import Container from "@/components/common/Container";
import PageBanner from "@/components/layout/PageBanner";
import SectionHeading from "@/components/common/SectionHeading";
import { companyData } from "@/data/company";
import { locationsData } from "@/data/locations";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    serviceType: "CCTV Camera Installation",
    propertyType: "Residential Villa",
    location: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please provide your name and contact phone number.");
      return;
    }
    setErrorMsg("");
    setIsSubmitted(true);
  };

  const handleWhatsAppForward = () => {
    const text = encodeURIComponent(
      `*New Service Consultation Request*\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.serviceType}\nProperty: ${formData.propertyType}\nLocation: ${formData.location}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/${companyData.whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <>
      <PageBanner
        title="Connect With Our Engineering Team"
        subtitle="Schedule a free technical on-site survey, request bespoke system quotations, or speak with our solutions architects."
        badge="Direct Consultation"
        breadcrumbs={[{ label: "Contact" }]}
        bgImage="/images/projects/project-commercial.jpg"
      />

      <section className="py-20 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Columns: Contact Info Cards */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-light text-[#1a1a1a] tracking-tight leading-tight">
                  We Are Ready to Secure & Automate Your Property
                </h2>
                <p className="mt-3 text-xs sm:text-sm text-gray-500 font-light leading-relaxed">
                  Have questions about camera placement, gate motor tonnage, smart lighting switches, or solar net metering? Reach out via direct call, WhatsApp, or email.
                </p>
              </div>

              {/* Direct Info Pills */}
              <div className="space-y-4">
                {/* Phone */}
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7ac142]/10 text-[#7ac142] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                      Direct Telephone Lines
                    </span>
                    <a
                      href={`tel:${companyData.phone}`}
                      className="text-base font-bold text-gray-900 hover:text-[#7ac142] transition-colors block mt-0.5"
                    >
                      {companyData.phoneDisplay}
                    </a>
                    <a
                      href={`tel:${companyData.alternatePhone}`}
                      className="text-xs text-gray-600 hover:text-[#7ac142] transition-colors block"
                    >
                      Alt: {companyData.alternatePhone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7ac142]/10 text-[#7ac142] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                      Official Inquiries
                    </span>
                    <a
                      href={`mailto:${companyData.salesEmail}`}
                      className="text-sm font-bold text-gray-900 hover:text-[#7ac142] transition-colors block mt-0.5"
                    >
                      {companyData.salesEmail}
                    </a>
                    <span className="text-xs text-gray-500">{companyData.supportEmail}</span>
                  </div>
                </div>

                {/* Address */}
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7ac142]/10 text-[#7ac142] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                      Headquarters & Experience Studio
                    </span>
                    <p className="text-sm text-gray-800 font-medium mt-0.5">
                      {companyData.address.fullAddress}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="p-5 rounded-2xl bg-[#f8f9fa] border border-gray-100 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#7ac142]/10 text-[#7ac142] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider block">
                      Operating Hours
                    </span>
                    <p className="text-xs text-gray-700 mt-0.5">{companyData.businessHours.weekdays}</p>
                    <p className="text-xs text-gray-700">{companyData.businessHours.saturday}</p>
                    <p className="text-[11px] text-[#588e2c] font-semibold mt-1">
                      {companyData.businessHours.sunday}
                    </p>
                  </div>
                </div>
              </div>

              {/* Fast WhatsApp Box */}
              <div className="p-6 rounded-2xl bg-[#0d0e10] text-white flex items-center justify-between shadow-xl">
                <div>
                  <h4 className="font-bold text-sm">Prefer Instant Chat?</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Connect with an engineer on WhatsApp.</p>
                </div>
                <a
                  href={companyData.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-all shadow-md inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right 7 Columns: Interactive Service Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-gray-100 shadow-xl">
              <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
                Project Consultation
              </span>
              <h3 className="text-2xl sm:text-3xl font-light text-[#1a1a1a] tracking-tight mb-2 leading-tight">
                Request a Free On-Site Inspection & Quote
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-light mb-6">
                Fill out the specifications below. Our solutions architect will review your project and get back to you within 2 working hours.
              </p>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-[#0d0e10]">
                    Thank You, {formData.name}!
                  </h4>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Your request for <span className="font-semibold text-gray-900">{formData.serviceType}</span> has been logged. An engineer will call you at <span className="font-semibold text-gray-900">{formData.phone}</span> shortly.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={handleWhatsAppForward}
                      className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Forward Details to WhatsApp</span>
                    </button>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold transition-colors"
                    >
                      Send Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 text-xs bg-red-50 text-red-600 border border-red-200 rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Senthil Kumar"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 XXXXX"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Project City / Area
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Palakkad / Coimbatore / Kochi"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Required Solution
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142] bg-white"
                      >
                        <option value="CCTV Camera Installation">4K CCTV Camera Installation</option>
                        <option value="Gate Automation">Sliding / Swing Gate Automation</option>
                        <option value="Home Automation">Smart Home Automation & Lighting</option>
                        <option value="Grid-Tied Solar Power">Grid-Tied Solar Power Plant</option>
                        <option value="Intercom Systems">IP Video Door Phone Intercom</option>
                        <option value="Access Control">Biometric Access & Attendance</option>
                        <option value="Electronic Security">Intruder & Perimeter Alarms</option>
                        <option value="Full Villa Integration">Full Villa Technology Integration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Property Classification
                      </label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142] bg-white"
                      >
                        <option value="Residential Villa">Independent Villa / Bungalow</option>
                        <option value="Gated Community">Gated Community / Apartment</option>
                        <option value="Commercial Office">Corporate Office / Tech Park</option>
                        <option value="Industrial Plant">Factory / Warehouse</option>
                        <option value="Educational / Hospital">Institutional Campus</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Scope of Work & Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Describe number of cameras, gate weight, approximate roof area, or target timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full bg-[#7ac142] hover:bg-[#68a637] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Consultation Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Service Locations Grid */}
      <section id="locations" className="py-20 bg-[#f8f9fa] border-t border-gray-100">
        <Container>
          <SectionHeading
            badge="South India Branches"
            title="Our Regional Offices & Service Belts"
            subtitle="Rapid 4-hour technical response fleet operating across Tamil Nadu."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locationsData.map((loc, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-base text-[#0d0e10]">{loc.city}</h4>
                    {loc.isHeadquarters && (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-[#7ac142] text-white px-2 py-0.5 rounded-full">
                        HQ
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{loc.address}</p>
                  <p className="text-xs font-semibold text-gray-800">{loc.phone}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Coverage: {loc.coverageAreas.slice(0, 3).join(", ")}</span>
                  <span className="font-bold text-[#588e2c]">{loc.projectsDone}+ Sites</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Embedded Google Maps */}
      <section className="py-16 bg-white border-t border-gray-100">
        <Container>
          <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-96 relative">
            <iframe
              src={companyData.googleMaps.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="D Technologies Headquarters & Experience Studio Location"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
