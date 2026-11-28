import type { Metadata } from "next";
import Home from "./Home";
import JsonLd from "./components/JsonLd";
import { homeFaqs } from "@/data/faqs";
import { pricingTiers } from "@/data/pricing";
import { APP_VERSION, DOWNLOAD_URL } from "@/lib/release";
import { absoluteUrl, BRAND_ID, faqPageJsonLd, organizationRef, SOFTWARE_ID } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Zalo Clean — Phần mềm dọn dẹp Zalo PC, giải phóng dung lượng ổ C",
  description:
    "Tiện ích quét, xem trước và dọn dẹp dữ liệu Zalo PC trực tiếp trên máy tính Windows. Dọn dung lượng Zalo máy tính và giải phóng ổ C an toàn.",
  alternates: {
    canonical: "https://zaloclean.com/",
  },
  openGraph: {
    title: "Zalo Clean — Phần mềm dọn dẹp Zalo PC, giải phóng dung lượng ổ C",
    description:
      "Tiện ích quét, xem trước và dọn dẹp dữ liệu Zalo PC trực tiếp trên máy tính Windows. Dọn dung lượng Zalo máy tính và giải phóng ổ C an toàn.",
    url: "https://zaloclean.com/",
    siteName: "Zalo Clean",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Zalo Clean cho Windows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zalo Clean — Phần mềm dọn dẹp Zalo PC, giải phóng dung lượng ổ C",
    description:
      "Tiện ích quét, xem trước và dọn dẹp dữ liệu Zalo PC trực tiếp trên máy tính Windows. Dọn dung lượng Zalo máy tính và giải phóng ổ C an toàn.",
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": SOFTWARE_ID,
      name: "Zalo Clean",
      url: absoluteUrl("/"),
      image: absoluteUrl("/images/og-cover.png"),
      screenshot: absoluteUrl("/images/zalo-clean-app.png"),
      operatingSystem: "Windows 10, Windows 11 (64-bit)",
      applicationCategory: "UtilitiesApplication",
      fileSize: "112MB",
      softwareVersion: APP_VERSION,
      downloadUrl: DOWNLOAD_URL,
      inLanguage: "vi",
      publisher: organizationRef,
      brand: { "@id": BRAND_ID },
      offers: pricingTiers.map((tier) => ({
        "@type": "Offer",
        name: `License trọn đời — ${tier.title}`,
        price: tier.price.replace(/\D/g, ""),
        priceCurrency: "VND",
        availability: "https://schema.org/InStock",
        url: absoluteUrl("/#pricing"),
      })),
      description:
        "Tiện ích tối ưu hóa bộ nhớ và dọn dẹp dung lượng Zalo PC trên hệ điều hành Windows, quét và dọn dữ liệu trực tiếp trên máy.",
    },
    faqPageJsonLd("/", homeFaqs),
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Home />
    </>
  );
}
