import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import { buildProductJsonLd } from "@/lib/seo";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.nameEn} (${product.nameMr}) — Wholesale & Retail`,
    description: `${product.descriptionEn} ${product.descriptionMr} Available wholesale from Gajargaon, Ajara, Kolhapur.`,
    alternates: {
      canonical: `/products/${product.slug}/`,
    },
    openGraph: {
      title: `${product.nameEn} (${product.nameMr}) | Balumama Agarbatti`,
      description: product.descriptionEn,
      images: [
        {
          url: product.image,
          width: 750,
          height: 1000,
          alt: `${product.nameEn} (${product.nameMr})`,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);
  const jsonLd = buildProductJsonLd(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
