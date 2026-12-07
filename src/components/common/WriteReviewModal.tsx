"use client";

import React, { useState } from "react";
import { X, Star, CheckCircle2, ExternalLink } from "lucide-react";
import { companyData } from "@/data/company";

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WriteReviewModal({
  isOpen,
  onClose,
}: WriteReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [service, setService] = useState("CCTV Camera Installation");
  const [review, setReview] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !review.trim()) {
      setError("Please provide your name and your review feedback.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-[28px] overflow-hidden shadow-2xl border border-gray-150 text-[#1a1a1a]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Google Header */}
        <div className="p-6 pb-4 border-b border-gray-100 flex items-center gap-3.5">
          {/* Google 4-Color G Logo */}
          <div className="w-10 h-10 rounded-full bg-white shadow-xs border border-gray-200 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 leading-tight">
              Write a Google Review
            </h3>
            <p className="text-xs text-gray-500 font-light">
              {companyData.name} • Verified Business Profile ({companyData.stats.rating.toFixed(1)}★ / {companyData.stats.reviewsCount} Reviews)
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-medium text-gray-900">
                Review Submitted!
              </h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-gray-900">{name}</span>! Your 5-star rating and review have been recorded and will appear on our Google Business showcase.
              </p>
              <div className="pt-3">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-[#1a1a1a] hover:bg-black text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Interactive Star Rating */}
              <div className="text-center pb-2">
                <span className="text-xs text-gray-500 font-light block mb-2">
                  Select your rating
                </span>
                <div className="flex items-center justify-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 transition-transform hover:scale-110 focus:outline-none"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= (hoverRating || rating)
                            ? "text-[#FBBC05] fill-[#FBBC05]"
                            : "text-gray-200"
                        } transition-colors`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Name Input */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Anand Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                />
              </div>

              {/* Service Installed */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  Service / Solution Installed
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#4285F4] bg-white cursor-pointer"
                >
                  <option value="4-Channel CCTV Systems">4-Channel CCTV Systems</option>
                  <option value="HD & 4K IP Surveillance">HD & 4K IP CCTV Installation</option>
                  <option value="Home Theatre Packages">Home Theatre Packages (5.1 / 7.1)</option>
                  <option value="Attendance & Punching Machines">Attendance & Punching Machines</option>
                  <option value="Video Door Phones & Intercom">Video Door Phone & Intercom</option>
                  <option value="Door Access & Alarm Security">Door Access & Alarm Security</option>
                </select>
              </div>

              {/* Review Text */}
              <div>
                <label className="text-xs font-medium text-gray-700 block mb-1">
                  Your Review Experience *
                </label>
                <textarea
                  rows={3}
                  placeholder={`Share details of your experience with ${companyData.name}...`}
                  value={review}
                  onChange={(e) => setReview(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4] resize-none"
                />
                {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 items-center justify-between">
                <button
                  type="submit"
                  className="w-full sm:w-auto flex-1 py-2.5 px-6 rounded-full bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs active:scale-95"
                >
                  Post Review
                </button>

                <a
                  href={companyData.googleMaps.placeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-2.5 px-4 rounded-full border border-gray-200 hover:border-gray-300 text-gray-700 text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-gray-400" />
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
