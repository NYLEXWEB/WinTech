import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import PageBanner from "@/components/layout/PageBanner";
import ServiceDetails from "@/components/services/ServiceDetails";
import ContactCTA from "@/components/home/ContactCTA";
import { servicesData } from "@/data/services";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.name} | D TECHNOLOGIES`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageBanner
        title={service.name}
        subtitle={service.shortDescription}
        badge={service.category}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
        bgImage={service.heroImage}
      />

      <ServiceDetails service={service} />

      <ContactCTA />
    </>
  );
}
