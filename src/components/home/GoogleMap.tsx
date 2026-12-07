import React from "react";
import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import Container from "@/components/common/Container";
import { MotionFrame } from "@/components/common/MotionFrame";
import { companyData } from "@/data/company";

export default function GoogleMap() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <Container size="wide">
        {/* Section Header */}
        <MotionFrame variant="rise" className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
            Experience Center
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
            Visit Our Live Demonstration Studio
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 font-light">
            Experience 4-Channel & 4K CCTV feeds, audition Dolby Atmos home theatre sound, and test biometric face punching machines live.
          </p>
        </MotionFrame>

        {/* Studio & Map Card */}
        <MotionFrame variant="focus" delay={0.08} className="grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-gray-100 shadow-xl bg-white">
          {/* Left Column: Office Details */}
          <div className="lg:col-span-5 p-8 sm:p-10 bg-[#0d0e10] text-white flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-[11px] uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-1">
                  Headquarters & Experience Studio
                </span>
                <h3 className="text-2xl font-light text-white tracking-tight">{companyData.name}</h3>
                <p className="text-xs text-gray-400 font-light mt-0.5">{companyData.legalName}</p>
              </div>

              <div className="space-y-4 text-xs font-light text-gray-300">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7ac142] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-white block mb-0.5">Address</span>
                    <span>{companyData.address.fullAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#7ac142] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-white block mb-0.5">Phone Lines</span>
                    <a href={`tel:${companyData.phone}`} className="hover:text-[#7ac142] transition-colors">
                      {companyData.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#7ac142] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-medium text-white block mb-0.5">Studio Hours</span>
                    <span>{companyData.businessHours.weekdays}</span>
                    <span className="block">{companyData.businessHours.saturday}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={companyData.googleMaps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-5 rounded-full border border-white/40 hover:border-white text-white text-xs font-medium tracking-wide transition-colors inline-flex items-center justify-center gap-2"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-7 min-h-[350px] lg:min-h-[420px] relative bg-gray-100">
            <iframe
              src={companyData.googleMaps.embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "350px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="WinTech Showroom & Experience Studio Location"
              className="w-full h-full"
            />
          </div>
        </MotionFrame>
      </Container>
    </section>
  );
}
