"use client";

import React, { useState } from "react";
import Link from "next/link";
import Container from "@/components/common/Container";
import ProductCard from "@/components/products/ProductCard";
import ProductDetailsModal from "@/components/products/ProductDetails";
import EnquiryModal from "@/components/common/EnquiryModal";
import { MotionFrame, MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionFrame";
import { productsData, ProductItem } from "@/data/products";

export default function ProductsPreview() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<ProductItem | null>(null);

  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <Container size="wide">
        {/* Section Header (Exact Coreo typography & button layout) */}
        <MotionFrame variant="slide-left" className="flex items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-5xl font-light text-[#1a1a1a] tracking-tight">
              Hardware Catalogue
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-light">
              4-Channel CCTV complete kits, 5.1/7.1 home theatre speaker packages, face attendance markers & 4K cameras.
            </p>
          </div>

          <Link
            href="/products"
            className="px-6 py-2.5 rounded-full border border-gray-400 hover:border-black text-xs sm:text-sm font-medium text-gray-800 transition-colors duration-200 shrink-0 hidden sm:inline-block"
          >
            Explore Catalogue
          </Link>
        </MotionFrame>

        {/* Products Grid with Lens Focus Frame Stagger */}
        <MotionStaggerGrid staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {productsData.slice(0, 4).map((product) => (
            <MotionStaggerItem key={product.id} variant="focus">
              <ProductCard
                product={product}
                onSelect={(p) => setSelectedProduct(p)}
                onEnquire={(p) => setEnquiryProduct(p)}
              />
            </MotionStaggerItem>
          ))}
        </MotionStaggerGrid>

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
