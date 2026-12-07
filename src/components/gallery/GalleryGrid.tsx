"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Maximize2, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { galleryData, galleryCategories, GalleryItem } from "@/data/gallery";
import Lightbox from "./Lightbox";

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryData
      : galleryData.filter((item) => item.category === activeCategory);

  const currentIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < filteredItems.length - 1) {
      setSelectedItem(filteredItems[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedItem(filteredItems[currentIndex - 1]);
    }
  };

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
        {galleryCategories.map((cat) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
              activeCategory === cat.category
                ? "bg-[#7ac142] text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredItems.map((item, idx) => (
          <motion.div
            key={`${activeCategory}-${item.id}`}
            initial={{ opacity: 0, clipPath: "inset(10% 0% 0% 0% round 16px)", scale: 1.03 }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1 }}
            transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setSelectedItem(item)}
            className="group relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-100 cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

            {/* Top Badge */}
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-black/60 text-[#7ac142] backdrop-blur-xs border border-white/10">
                {item.categoryLabel}
              </span>
            </div>

            {/* Hover Icon */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-9 h-9 rounded-full bg-white/90 text-gray-900 flex items-center justify-center shadow-md">
                <Maximize2 className="w-4 h-4 text-[#7ac142]" />
              </div>
            </div>

            {/* Coreo Frosted Bottom Glass Bar */}
            <div className="coreo-glass-bar absolute bottom-0 left-0 right-0 px-6 py-4 flex items-center justify-between text-white rounded-b-[24px]">
              <span className="truncate pr-3 text-base sm:text-lg font-light tracking-wide text-white drop-shadow-sm">{item.title}</span>
              <span className="shrink-0 text-white/90 font-light text-xs sm:text-sm tracking-[0.15em] uppercase">{item.location}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <Lightbox
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onNext={handleNext}
        onPrev={handlePrev}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex >= 0 && currentIndex < filteredItems.length - 1}
      />
    </div>
  );
}
