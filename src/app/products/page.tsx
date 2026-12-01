import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { WholesaleInquirySection } from "@/components/WholesaleInquirySection";

export const metadata: Metadata = {
  title: "All Fragrances & Wholesale Catalog",
  description:
    "Explore all 15 authentic Balumama Agarbatti varieties: Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi, Lavender & Champa boxes, Natural pouches, New 100g Silver Pack (₹80 MRP) & Wholesale Ladi Strips.",
  alternates: {
    canonical: "/products/",
  },
};

export default function ProductsPage() {
  return (
    <>
      <CatalogBrowser />
      <WholesaleInquirySection />
    </>
  );
}
