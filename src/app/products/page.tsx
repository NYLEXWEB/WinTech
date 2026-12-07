"use client";

import React, { useState, useMemo } from "react";
import { Search, Filter, ShieldCheck, Phone, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import PageBanner from "@/components/layout/PageBanner";
import ProductCard from "@/components/products/ProductCard";
import ProductDetailsModal from "@/components/products/ProductDetails";
import EnquiryModal from "@/components/common/EnquiryModal";
import ContactCTA from "@/components/home/ContactCTA";
import { productsData, productCategories, ProductItem } from "@/data/products";
import { companyData } from "@/data/company";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    return productsData.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.categorySlug === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <PageBanner
        title="CCTV Systems, Home Theatres & Attendance Products"
        subtitle="Explore turnkey 4-Channel CCTV kits, 5.1/7.1 Dolby Atmos speaker packages, face attendance markers & 4K ColorVu cameras."
        badge="WinTech Showroom"
        breadcrumbs={[{ label: "Products" }]}
        bgImage="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1600&q=80"
      />

      <section className="py-16 bg-white">
        <Container>
          {/* Top Bar with Search & Category Filter Pills */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 mb-8">
            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search 4CH CCTV, home theatre, punching..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:border-[#7ac142] focus:ring-1 focus:ring-[#7ac142]"
              />
            </div>

            {/* Hardware Quality Notice */}
            <div className="flex items-center gap-2 text-xs text-gray-600 bg-[#f0f9eb] px-4 py-2 rounded-xl border border-[#7ac142]/30">
              <ShieldCheck className="w-4 h-4 text-[#7ac142]" />
              <span>All products are backed by genuine OEM warranty and certified testing</span>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === cat.slug
                    ? "bg-[#7ac142] text-white shadow-xs"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="mb-6 flex items-center justify-between text-xs text-gray-500 font-medium">
            <span>
              Showing <span className="text-gray-900 font-bold">{filteredProducts.length}</span> verified products
            </span>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-[#588e2c] hover:underline"
              >
                Clear search filter
              </button>
            )}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
              <p className="text-gray-600 text-sm">No hardware matches your search criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-3 px-4 py-2 rounded-lg bg-[#7ac142] text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, idx) => (
                <motion.div
                  key={`${selectedCategory}-${product.id}`}
                  initial={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProductCard
                    product={product}
                    onSelect={(p) => setSelectedProduct(p)}
                    onEnquire={(p) => setEnquiryProduct(p)}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Procurement & Pricing Notice */}
      <section className="py-12 bg-[#f8f9fa] border-t border-gray-100 text-xs text-gray-600">
        <Container className="text-center max-w-3xl space-y-2">
          <p className="font-semibold text-gray-800">
            Note on Commercial Availability & Project Pricing
          </p>
          <p>
            WinTech provides complete product-and-installation packages tailored for homes, retail shops, offices, and commercial spaces. Contact us on call or WhatsApp for exact package pricing and demo options.
          </p>
        </Container>
      </section>

      <ContactCTA />

      {/* Product Quick Specs Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={(p) => {
          setSelectedProduct(null);
          setEnquiryProduct(p);
        }}
      />

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={!!enquiryProduct}
        onClose={() => setEnquiryProduct(null)}
        defaultSubject={
          enquiryProduct
            ? `Price Quote: ${enquiryProduct.brand} - ${enquiryProduct.name}`
            : "Product Enquiry"
        }
        category="Hardware Pricing Quote"
      />
    </>
  );
}
