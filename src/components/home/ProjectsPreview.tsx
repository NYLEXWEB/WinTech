"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/common/Container";

export default function ProjectsPreview() {
  const projects = [
    {
      id: "p1",
      title: "Waterfront Villa CCTV & Gates",
      location: "Palakkad, Kerala",
      image: "/images/projects/project-villa.jpg",
      type: "standard",
    },
    {
      id: "p2",
      title: "Corporate Tech Park AI Security",
      location: "Coimbatore Corridor",
      image: "/images/projects/project-commercial.jpg",
      type: "standard",
    },
    {
      id: "p3",
      title: "100kW Industrial Rooftop Solar Power Plant",
      location: "Kinfra Industrial Park, Palakkad",
      image: "/images/projects/project-solar.jpg",
      type: "wide",
    },
    {
      id: "p4",
      title: "Prestige High-Rise Intercom & Access",
      location: "Kochi Marine Drive",
      image: "/images/projects/project-tower.jpg",
      type: "tall",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <Container size="wide">
        {/* Section Header (Exact Coreo typography & button from Screenshot 2) */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
            Our Projects
          </h2>

          <Link
            href="/gallery"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors duration-200"
          >
            Explore Projects
          </Link>
        </div>

        {/* Bento Grid (Exact composition from Screenshot 2) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left 8 Columns (Top 2 cards + Bottom 1 wide card) */}
          <div className="lg:col-span-8 flex flex-col gap-5 sm:gap-6">
            {/* Top 2 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
              {/* Card 1 */}
              <div className="group relative aspect-4/3 rounded-[24px] overflow-hidden bg-gray-100 shadow-xs hover:shadow-xl transition-all duration-300">
                <Image
                  src={projects[0].image}
                  alt={projects[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Frosted Bottom Glass Bar */}
                <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 px-6 py-4 sm:py-5 flex items-center justify-between text-white rounded-b-[24px]">
                  <span className="truncate pr-3 text-base sm:text-lg lg:text-xl font-light tracking-wide text-white drop-shadow-sm">{projects[0].title}</span>
                  <span className="shrink-0 text-white/90 text-xs sm:text-sm font-light tracking-[0.15em] uppercase">{projects[0].location}</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group relative aspect-4/3 rounded-[24px] overflow-hidden bg-gray-100 shadow-xs hover:shadow-xl transition-all duration-300">
                <Image
                  src={projects[1].image}
                  alt={projects[1].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Frosted Bottom Glass Bar */}
                <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 px-6 py-4 sm:py-5 flex items-center justify-between text-white rounded-b-[24px]">
                  <span className="truncate pr-3 text-base sm:text-lg lg:text-xl font-light tracking-wide text-white drop-shadow-sm">{projects[1].title}</span>
                  <span className="shrink-0 text-white/90 text-xs sm:text-sm font-light tracking-[0.15em] uppercase">{projects[1].location}</span>
                </div>
              </div>
            </div>

            {/* Bottom Wide Panoramic Card */}
            <div className="group relative aspect-21/9 sm:aspect-21/8 min-h-[220px] rounded-[24px] overflow-hidden bg-gray-100 shadow-xs hover:shadow-xl transition-all duration-300">
              <Image
                src={projects[2].image}
                alt={projects[2].title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Frosted Bottom Glass Bar */}
              <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 px-6 py-4 sm:py-5 flex items-center justify-between text-white rounded-b-[24px]">
                <span className="truncate pr-4 text-base sm:text-lg lg:text-xl font-light tracking-wide text-white drop-shadow-sm">{projects[2].title}</span>
                <span className="shrink-0 text-white/90 text-xs sm:text-sm font-light tracking-[0.15em] uppercase">{projects[2].location}</span>
              </div>
            </div>
          </div>

          {/* Right 4 Columns (Tall Portrait Card spanning full height) */}
          <div className="lg:col-span-4">
            <div className="group relative h-full min-h-[380px] lg:min-h-full rounded-[24px] overflow-hidden bg-gray-100 shadow-xs hover:shadow-xl transition-all duration-300">
              <Image
                src={projects[3].image}
                alt={projects[3].title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Frosted Bottom Glass Bar */}
              <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 px-6 py-4 sm:py-5 flex items-center justify-between text-white rounded-b-[24px]">
                <span className="truncate pr-3 text-base sm:text-lg lg:text-xl font-light tracking-wide text-white drop-shadow-sm">{projects[3].title}</span>
                <span className="shrink-0 text-white/90 text-xs sm:text-sm font-light tracking-[0.15em] uppercase">{projects[3].location}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
