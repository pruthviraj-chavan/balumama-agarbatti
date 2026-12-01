import { BRAND } from "@/data/brand";
import { PRODUCTS, type AgarbattiProduct } from "@/data/catalog";

export function buildHomeJsonLd() {
  const siteUrl = BRAND.siteUrl;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${BRAND.nameEn} | ${BRAND.nameMr}`,
        description:
          "Wholesale and retail handcrafted natural agarbatti (Mogra, Chandan, Gulab, Kevda, Sugandhi, Promvedi, Loban, Kasturi) from Gajargaon, Ajara, Kolhapur.",
        inLanguage: ["en-IN", "mr-IN"],
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: BRAND.nameEn,
        alternateName: BRAND.nameMr,
        url: siteUrl,
        logo: `${siteUrl}/images/sant-balumama-portrait.webp`,
        founder: BRAND.proprietors.map((p) => ({
          "@type": "Person",
          name: p.nameEn,
          alternateName: p.nameMr,
        })),
        sameAs: [BRAND.instagram.profileUrl],
        contactPoint: BRAND.phones.map((phone) => ({
          "@type": "ContactPoint",
          telephone: `+91-${phone.raw}`,
          contactType: "wholesale and customer support",
          areaServed: "IN",
          availableLanguage: ["Marathi", "Hindi", "English"],
        })),
      },
      {
        "@type": "LocalBusiness",
        "@id": `${siteUrl}/#localbusiness`,
        name: `${BRAND.nameEn} (${BRAND.nameMr})`,
        image: `${siteUrl}/images/hero-sanctum.webp`,
        url: siteUrl,
        telephone: `+91-${BRAND.phones[0].raw}`,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Near Stand, Chaloba Galli, At Post Gajargaon",
          addressLocality: "Ajara",
          addressRegion: "Maharashtra",
          postalCode: BRAND.address.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "16.11860",
          longitude: "74.20590",
        },
        areaServed: [
          "Ajara",
          "Kolhapur",
          "Sangli",
          "Satara",
          "Sindhudurg",
          "Goa",
          "Pune",
          "Maharashtra",
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "08:00",
            closes: "20:30",
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#catalog`,
        name: "Balumama Agarbatti Incense Collection",
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${siteUrl}/products/${p.slug}/`,
          name: `${p.nameEn} (${p.nameMr})`,
        })),
      },
    ],
  };
}

export function buildProductJsonLd(product: AgarbattiProduct) {
  const siteUrl = BRAND.siteUrl;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${siteUrl}/products/${product.slug}/#product`,
        name: `${product.nameEn} — ${product.nameMr}`,
        sku: product.sku,
        image: `${siteUrl}${product.image}`,
        description: `${product.descriptionEn} ${product.descriptionMr}`,
        category: (
          {
            "signature-box": "Incense Sticks Boxes",
            "natural-pouch": "Natural Incense Pouches",
            "value-pack": "Value Packs & Retail Ladi Strips",
          } as const
        )[product.category],
        brand: {
          "@type": "Brand",
          name: BRAND.nameEn,
        },
        offers: {
          "@type": "Offer",
          url: `${siteUrl}/products/${product.slug}/`,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          seller: {
            "@type": "Organization",
            name: BRAND.nameEn,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${siteUrl}/products/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.nameEn,
            item: `${siteUrl}/products/${product.slug}/`,
          },
        ],
      },
    ],
  };
}
