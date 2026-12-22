import type { Metadata } from "next";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MobileShareCta from "../components/MobileShareCta";
import JsonLd from "../components/JsonLd";
import { downloadFaqs } from "@/data/faqs";
import { absoluteUrl, faqPageJsonLd, NON_AFFILIATION_NOTICE } from "@/lib/seo";
import { APP_VERSION, DOWNLOAD_URL, INSTALLER_SIZE, SUPPORT_EMAIL } from "@/lib/release";

export const metadata: Metadata = {
  title: "Tải Zalo Clean cho Windows — Phần mềm dọn dẹp Zalo PC an toàn",
  description:
    "Tải Zalo Clean 1.0 cho Windows 10/11 x64. Phần mềm dọn dẹp Zalo PC: quét và dọn cơ bản miễn phí, dọn sâu ảnh, video, file cũ theo tháng, giải phóng ổ C an toàn.",
  alternates: { canonical: "https://zaloclean.com/download/" },
  openGraph: {
    title: "Tải Zalo Clean cho Windows — Phần mềm dọn dẹp Zalo PC an toàn",
    description:
      "Tải Zalo Clean 1.0 cho Windows 10/11 x64. Phần mềm dọn dẹp Zalo PC: quét và dọn cơ bản miễn phí, dọn sâu ảnh, video, file cũ theo tháng, giải phóng ổ C an toàn.",
    url: "https://zaloclean.com/download/",
    siteName: "Zalo Clean",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630, alt: "Zalo Clean cho Windows" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

const installationSteps = [
  { title: "Tải bộ cài", text: "Bấm nút tải ở trên." },
  { title: "Mở file vừa tải", text: "Windows có thể hiện cảnh báo, xem cách xử lý ngay bên dưới." },
  { title: "Cài và mở Zalo Clean", text: "Làm theo hướng dẫn trên màn hình." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Tải Zalo Clean", item: absoluteUrl("/download/") },
      ],
    },
    faqPageJsonLd("/download/", downloadFaqs),
  ],
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <JsonLd data={jsonLd} />
      <Header activePath="download" />

      <main className="flex-1">
        {/* Hero Band */}
        <section className="bg-warm-paper bg-v-watermark hairline-b py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink-black leading-[1.08]">
              Tải Zalo Clean cho Windows<span className="text-blue-electric">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Quét và dọn cơ bản miễn phí.
            </p>

            <MobileShareCta className="mt-7" />
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={DOWNLOAD_URL}
                className="hidden md:inline-flex items-center justify-center gap-2.5 bg-ink-black hover:bg-midnight text-white px-6 py-4 font-heading text-base font-semibold btn-offset-hover"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">download</span>
                <span>Tải Zalo Clean</span>
              </a>
              <p className="text-sm text-on-surface-variant">
                Windows 10 và 11 (64-bit) · {INSTALLER_SIZE} · bản {APP_VERSION} (
                <a href="/phien-ban/" className="underline underline-offset-4">có gì mới</a>)
              </p>
            </div>

            <p className="mt-5 max-w-2xl text-xs text-on-surface-variant leading-relaxed">
              {NON_AFFILIATION_NOTICE}
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-14">
          {/* 1. Cài đặt */}
          <section id="installation" className="scroll-mt-24">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-black">Cài đặt trong 3 bước</h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {installationSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-surface-container-lowest hairline-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-warm-paper hairline-all font-mono text-xs font-bold text-blue-electric mb-4">
                      {index + 1}
                    </span>
                    <h3 className="font-heading text-base font-bold text-ink-black">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 2. SmartScreen Guide */}
          <section
            id="smartscreen"
            className="scroll-mt-24 bg-warm-paper hairline-all p-6 sm:p-8"
          >
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-black">
              Windows hiện cảnh báo khi mở bộ cài?
            </h2>
            <p className="mt-2 text-base text-on-surface-variant leading-relaxed">
              Cảnh báo này hiện ra vì Zalo Clean chưa có chữ ký số. Nếu bạn tải từ zaloclean.com, bấm{" "}
              <strong className="text-ink-black">More info</strong> rồi{" "}
              <strong className="text-ink-black">Run anyway</strong>.
            </p>

            {/* Visual SmartScreen Guide */}
            <div className="mt-6 bg-surface-container-lowest hairline-all p-4">
              <div className="hidden sm:block">
                <Image
                  src="/images/smartscreen-guide-desktop.svg"
                  alt="Hình minh họa thao tác SmartScreen trên Windows: Bước 1 chọn More info, Bước 2 chọn Run anyway"
                  width={820}
                  height={280}
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="block sm:hidden">
                <Image
                  src="/images/smartscreen-guide-mobile.svg"
                  alt="Hình minh họa thao tác SmartScreen trên Windows: Bước 1 chọn More info, Bước 2 chọn Run anyway"
                  width={360}
                  height={450}
                  className="w-full h-auto object-contain mx-auto max-w-[340px]"
                />
              </div>
              <p className="text-center font-mono text-xs text-outline mt-2">
                Hình minh họa thao tác trên Windows
              </p>
            </div>

            <p className="mt-4 text-sm text-on-surface-variant leading-relaxed">
              Không cần tắt phần mềm diệt virus. Nếu máy báo có mã độc, hãy dừng lại và{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="underline underline-offset-4">báo cho chúng tôi</a>.
            </p>
          </section>

          {/* 3. Cách dùng */}
          <section id="user-guide" className="scroll-mt-24">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-black">Dọn lần đầu</h2>
            <p className="mt-3 text-base text-on-surface-variant leading-relaxed">
              Bấm quét, tích mục muốn dọn, thoát Zalo rồi xác nhận. Đã dọn là xoá hẳn, nên ảnh, video, file nào còn cần, hãy lưu ra chỗ khác trước.
            </p>
          </section>

          {/* 4. FAQ */}
          <section id="faq" className="scroll-mt-24">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-black">Hay được hỏi</h2>
            <div className="mt-6 space-y-3">
              {downloadFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-surface-container-lowest hairline-all p-5 open:bg-warm-paper"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-heading text-base font-bold text-ink-black gap-4">
                    <span>{faq.question}</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-blue-electric group-open:rotate-180 transition-transform shrink-0">
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <p className="text-base text-on-surface-variant">
            Cần giúp? Viết cho chúng tôi:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-blue-electric hover:underline break-all">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
