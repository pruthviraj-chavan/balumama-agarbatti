import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { WholesaleInquirySection } from "@/components/WholesaleInquirySection";

export const metadata: Metadata = {
  title: "All Fragrances & Wholesale Catalog",
  description:
    "Explore all 11 authentic Balumama Agarbatti fragrances: Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi boxes & Natural Loban, Gulab, Mogra, Chandan, Kasturi pouches.",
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
