export const SITE_URL = "https://zaloclean.com";

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

// Cùng một câu cho /disclaimer/, footer và trang tải.
export const NON_AFFILIATION_NOTICE =
  "Zalo Clean là phần mềm tiện ích độc lập, không phải sản phẩm chính thức của Zalo hoặc VNG, không đại diện và không được các đơn vị này tài trợ hoặc bảo chứng.";

// Chủ thể cung cấp: dùng cùng một cách gọi ở /terms/, footer và JSON-LD.
export const VUVINA_STATUS = "thương hiệu do cá nhân vận hành, chưa phải pháp nhân doanh nghiệp";
export const PROVIDER_STATEMENT = `Zalo Clean được phát triển và cung cấp bởi VUVINA — ${VUVINA_STATUS}.`;

export const ORGANIZATION_ID = "https://vuvina.vn/#organization";
export const BRAND_ID = `${SITE_URL}/#brand`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;

export const organizationRef = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "VUVINA",
  url: "https://vuvina.vn/",
};

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { ...organizationRef, description: `VUVINA là ${VUVINA_STATUS}.`, brand: { "@id": BRAND_ID } },
    {
      "@type": "Brand",
      "@id": BRAND_ID,
      name: "Zalo Clean",
      url: absoluteUrl("/"),
      logo: absoluteUrl("/images/logo.png"),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: absoluteUrl("/"),
      name: "Zalo Clean",
      alternateName: "Zalo Clean by VUVINA",
      inLanguage: "vi-VN",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export function faqPageJsonLd(path: string, faqs: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    inLanguage: "vi-VN",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

// Metadata chia sẻ mạng xã hội cho các trang chính sách.
export function socialMetadata(title: string, description: string, path: string) {
  const image = { url: "/images/og-cover.png", width: 1200, height: 630, alt: "Zalo Clean cho Windows" };
  return {
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: "Zalo Clean",
      locale: "vi_VN",
      type: "website" as const,
      images: [image],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image.url],
    },
  };
}
