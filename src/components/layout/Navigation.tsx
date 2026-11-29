"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { navigationData, NavItem } from "@/data/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
      {navigationData.mainNav.map((item) => {
        const hasChildren = item.children && item.children.length > 0;
        const active = isActive(item.href);

        if (hasChildren) {
          return (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className={`flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                  active
                    ? "text-[#7ac142] bg-[#f0f9eb]"
                    : "text-gray-700 hover:text-[#7ac142] hover:bg-gray-50"
                }`}
              >
                <span>{item.label}</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </Link>

              {/* Dropdown Menu */}
              <div className="absolute left-0 top-full pt-2 w-72 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-2 overflow-hidden">
                  {item.children?.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="block p-2.5 rounded-lg hover:bg-[#f0f9eb] group/item transition-colors"
                    >
                      <div className="text-xs font-semibold text-gray-900 group-hover/item:text-[#588e2c]">
                        {child.label}
                      </div>
                      <div className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                        {child.description}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
              active
                ? "text-[#7ac142] bg-[#f0f9eb]"
                : "text-gray-700 hover:text-[#7ac142] hover:bg-gray-50"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
