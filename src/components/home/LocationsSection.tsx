import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import Container from "@/components/common/Container";
import { locationsData } from "@/data/locations";

export default function LocationsSection() {
  return (
    <section className="py-20 bg-[#fafafa] border-t border-gray-100">
      <Container size="wide">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
            Coverage Area
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
            Service Locations
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2 font-light">
            Dedicated service fleets and regional offices operating across key districts in South India.
          </p>
        </div>

        {/* 3-Col Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locationsData.map((loc, idx) => (
            <div
              key={idx}
              className={`p-7 rounded-[26px] border transition-all duration-300 flex flex-col justify-between ${
                loc.isHeadquarters
                  ? "bg-[#0d0e10] text-white border-white/10 shadow-xl"
                  : "bg-white text-gray-900 border-gray-100 shadow-xs hover:shadow-lg"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3
                    className={`text-lg font-bold ${
                      loc.isHeadquarters ? "text-white" : "text-[#1a1a1a]"
                    }`}
                  >
                    {loc.city}
                  </h3>
                  {loc.isHeadquarters && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#7ac142] text-white">
                      Headquarters
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-xs font-light">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#7ac142] shrink-0 mt-0.5" />
                    <span className={loc.isHeadquarters ? "text-gray-300" : "text-gray-600"}>
                      {loc.address}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#7ac142] shrink-0" />
                    <a
                      href={`tel:${loc.phone}`}
                      className={
                        loc.isHeadquarters
                          ? "text-gray-200 hover:text-[#7ac142]"
                          : "text-gray-700 hover:text-[#7ac142]"
                      }
                    >
                      {loc.phone}
                    </a>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#7ac142] shrink-0" />
                    <span className={loc.isHeadquarters ? "text-gray-300" : "text-gray-600"}>
                      {loc.email}
                    </span>
                  </div>
                </div>

                {/* Coverage tags */}
                <div className="mt-5 pt-4 border-t border-gray-200/20">
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider block mb-2 ${
                      loc.isHeadquarters ? "text-[#7ac142]" : "text-[#588e2c]"
                    }`}
                  >
                    Coverage Areas
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {loc.coverageAreas.map((area, aIdx) => (
                      <span
                        key={aIdx}
                        className={`text-[11px] px-2.5 py-0.5 rounded-full font-light ${
                          loc.isHeadquarters
                            ? "bg-white/10 text-gray-300"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className={`mt-6 pt-4 border-t text-xs font-medium flex items-center justify-between ${
                  loc.isHeadquarters
                    ? "border-white/10 text-gray-400"
                    : "border-gray-100 text-gray-500"
                }`}
              >
                <span>Delivered Sites</span>
                <span className="text-[#7ac142] font-semibold">{loc.projectsDone}+ Installations</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
