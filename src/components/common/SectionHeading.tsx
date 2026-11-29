import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  dark?: boolean;
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  dark = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`mb-12 ${
        centered ? "text-center mx-auto max-w-3xl" : "max-w-2xl"
      } ${className}`}
    >
      {badge && (
        <span
          className={`text-xs uppercase font-medium tracking-[0.2em] block mb-2 ${
            dark ? "text-[#7ac142]" : "text-[#7ac142]"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-5xl font-light tracking-tight leading-tight ${
          dark ? "text-white" : "text-[#1a1a1a]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-xs sm:text-sm font-light leading-relaxed ${
            dark ? "text-gray-400" : "text-gray-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
