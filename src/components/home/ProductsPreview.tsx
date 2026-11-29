"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/common/Container";
import ProductCard from "@/components/products/ProductCard";
import ProductDetailsModal from "@/components/products/ProductDetails";
import EnquiryModal from "@/components/common/EnquiryModal";
import { productsData, ProductItem } from "@/data/products";

export default function ProductsPreview() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<ProductItem | null>(null);

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <Container size="wide">
        {/* Section Header (Exact Coreo typography & button layout) */}
        <div className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
              Hardware Catalogue
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-light">
              Enterprise 4K cameras, network recorders, Italian gate motors, and Tier-1 solar modules.
            </p>
          </div>

          <Link
            href="/products"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors duration-200 shrink-0 hidden sm:inline-block"
          >
            Explore Catalogue
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData.slice(0, 4).map((product) => (
            <div key={product.id}>
              <ProductCard
                product={product}
                onSelect={(p) => setSelectedProduct(p)}
                onEnquire={(p) => setEnquiryProduct(p)}
              />
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs font-medium text-gray-800 transition-colors inline-block"
          >
            Explore All Products
          </Link>
        </div>
      </Container>

      {/* Product Details Specs Modal */}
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
            ? `${enquiryProduct.brand} - ${enquiryProduct.name}`
            : "Product Enquiry"
        }
        category="Hardware Pricing Enquiry"
      />
    </section>
  );
}
