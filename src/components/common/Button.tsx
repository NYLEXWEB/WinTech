import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "white" | "dark";
  size?: "sm" | "md" | "lg";
  icon?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  icon = false,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 cursor-pointer text-center select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-base",
  };

  const variantClasses = {
    primary:
      "bg-[#7ac142] text-white hover:bg-[#68a637] shadow-sm hover:shadow-md border border-transparent",
    secondary:
      "bg-[#f0f9eb] text-[#588e2c] hover:bg-[#7ac142] hover:text-white border border-[#7ac142]/20",
    outline:
      "bg-transparent text-[#0d0e10] border border-gray-300 hover:border-[#7ac142] hover:text-[#7ac142] hover:bg-[#f0f9eb]/40",
    white:
      "bg-white text-[#0d0e10] hover:bg-[#7ac142] hover:text-white shadow-sm border border-transparent",
    dark:
      "bg-[#0d0e10] text-white hover:bg-[#1f2937] border border-transparent",
  };

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={combinedClasses}
        >
          <span>{children}</span>
          {icon && <ArrowRight className="ml-2 w-4 h-4" />}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        <span>{children}</span>
        {icon && <ArrowRight className="ml-2 w-4 h-4" />}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClasses}
    >
      <span>{children}</span>
      {icon && <ArrowRight className="ml-2 w-4 h-4" />}
    </button>
  );
}
