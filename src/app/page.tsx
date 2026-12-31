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
    "Phần mềm quét và dọn dữ liệu Zalo PC trên Windows: dọn miễn phí bộ nhớ tạm, ảnh xem trước, bản Zalo cũ; dọn sâu ảnh, video, file cũ theo tháng. Không đọc tin nhắn, giải phóng ổ C an toàn.",
  alternates: {
    canonical: "https://zaloclean.com/",
  },
  openGraph: {
    title: "Zalo Clean — Phần mềm dọn dẹp Zalo PC, giải phóng dung lượng ổ C",
    description:
      "Phần mềm quét và dọn dữ liệu Zalo PC trên Windows: dọn miễn phí bộ nhớ tạm, ảnh xem trước, bản Zalo cũ; dọn sâu ảnh, video, file cũ theo tháng. Không đọc tin nhắn, giải phóng ổ C an toàn.",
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
      "Phần mềm quét và dọn dữ liệu Zalo PC trên Windows: dọn miễn phí bộ nhớ tạm, ảnh xem trước, bản Zalo cũ; dọn sâu ảnh, video, file cũ theo tháng. Không đọc tin nhắn, giải phóng ổ C an toàn.",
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
      screenshot: absoluteUrl("/images/zalo-clean-app-1-0-7.png"),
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
        "Phần mềm Windows quét và dọn dữ liệu Zalo PC trực tiếp trên máy: dọn miễn phí bộ nhớ tạm, nhật ký lỗi, ảnh xem trước, bản Zalo cũ; có license thì dọn ảnh, video, tin nhắn thoại, file đã nhận theo mốc tháng và tài khoản Zalo không còn dùng. Không đọc tin nhắn, không sửa cơ sở dữ liệu Zalo, chỉ dọn khi Zalo đã thoát.",
      featureList: [
        "Quét dung lượng Zalo PC theo loại dữ liệu và theo tháng",
        "Danh sách file lớn nhất",
        "Dọn miễn phí: bộ nhớ tạm, nhật ký lỗi, ảnh xem trước, gói cập nhật và bản Zalo cũ",
        "Dọn ảnh, video, tin nhắn thoại, file đã nhận, giữ lại 3, 6, 12 hoặc 24 tháng gần nhất",
        "Dọn ảnh, video bị lưu hai lần",
        "Dọn tài khoản Zalo khác không còn dùng trên máy, chọn từng tài khoản",
        "Xoá hẳn sau khi xác nhận, ổ đĩa trống ngay",
        "Không dọn khi Zalo đang mở",
      ],
      isAccessibleForFree: true,
      releaseNotes: absoluteUrl("/phien-ban/"),
      datePublished: "2026-12-22",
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
