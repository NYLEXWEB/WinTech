import React from "react";
import { ShieldCheck, Award, Wrench, Clock, Headphones, Zap } from "lucide-react";
import Container from "@/components/common/Container";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: ShieldCheck,
      title: "100% OEM Direct Hardware",
      description:
        "Authorized integrator for Hikvision, Dahua, Beninca, Somfy, and Tata Power Solar with genuine manufacturer warranties.",
    },
    {
      icon: Award,
      title: "Zero-Compromise Engineering",
      description:
        "Rigorous concealed piping, weather-rated outdoor enclosures, surge suppressors, and clean rack dressing on every site.",
    },
    {
      icon: Wrench,
      title: "Certified In-House Technicians",
      description:
        "Our deployments are never sub-contracted. Our engineers undergo regular OEM factory certification and safety training.",
    },
    {
      icon: Clock,
      title: "4-Hour SLA Emergency Response",
      description:
        "Rapid field technical fleet operating across Palakkad, Coimbatore, Thrissur, and key Kerala & Tamil Nadu regional corridors.",
    },
    {
      icon: Zap,
      title: "Turnkey Net Metering & Approvals",
      description:
        "End-to-end statutory approvals and bi-directional net metering installation handled smoothly with electricity boards.",
    },
    {
      icon: Headphones,
      title: "Preventive AMC Protection Plans",
      description:
        "Quarterly health checks, optics cleaning, camera focus recalibration, and priority replacement guarantees.",
    },
  ];

  return (
    <section className="py-20 bg-[#0d0e10] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(122,193,66,0.08),transparent_50%)]" />

      <Container size="wide" className="relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs uppercase font-medium tracking-[0.2em] text-[#7ac142] block mb-2">
            Why D Technologies
          </span>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight">
            Engineered for Precision & Enduring Peace of Mind
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-3 font-light leading-relaxed">
            We deliver the highest standards of hardware integrity, cabling craftsmanship, and responsive after-sales service.
          </p>
        </div>

        {/* 6 Coreo Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <div
                key={idx}
                className="coreo-glass-card rounded-[26px] p-8 hover:border-[#7ac142]/40 transition-all duration-300 group hover:-translate-y-1 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 text-[#7ac142] flex items-center justify-center mb-6 group-hover:bg-[#7ac142] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#7ac142] transition-colors mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
