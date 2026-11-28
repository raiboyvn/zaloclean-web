import type { Metadata } from "next";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";
import MobileShareCta from "../components/MobileShareCta";
import { APP_TAG, APP_VERSION, DOWNLOAD_URL, INSTALLER_NAME, INSTALLER_SIZE, SUPPORT_EMAIL } from "@/lib/release";

export const metadata: Metadata = {
  title: "Tải Zalo Clean cho Windows — Phần mềm dọn dẹp Zalo PC an toàn",
  description:
    "Tải Zalo Clean cho Windows 10/11 x64. Phần mềm dọn dẹp Zalo PC, hỗ trợ quét và xem trước miễn phí, dọn dung lượng Zalo máy tính và giải phóng ổ C an toàn.",
  alternates: { canonical: "https://zaloclean.com/download/" },
  openGraph: {
    title: "Tải Zalo Clean cho Windows — Phần mềm dọn dẹp Zalo PC an toàn",
    description:
      "Tải Zalo Clean cho Windows 10/11 x64. Phần mềm dọn dẹp Zalo PC, hỗ trợ quét và xem trước miễn phí, dọn dung lượng Zalo máy tính và giải phóng ổ C an toàn.",
    url: "https://zaloclean.com/download/",
    siteName: "Zalo Clean",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630, alt: "Zalo Clean cho Windows" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
};

const installationSteps = [
  {
    title: "Tải bộ cài từ nguồn chính thức",
    text: "Dùng nút tải trên trang này. Kiểm tra nguồn GitHub Releases và tên file bên dưới trước khi mở bộ cài.",
  },
  {
    title: "Mở bộ cài đã tải",
    text: "Nếu Windows hiển thị cảnh báo SmartScreen, đọc hướng dẫn bên dưới và kiểm tra nguồn tải trước khi quyết định chạy.",
  },
  {
    title: "Làm theo trình cài đặt",
    text: "Đọc các thông báo và làm theo hướng dẫn của bộ cài. Chờ quá trình cài đặt hoàn tất rồi mở Zalo Clean.",
  },
];

const usageSteps = [
  {
    title: "Quét dữ liệu",
    text: "Mở Zalo Clean và bắt đầu quét để kiểm tra dung lượng media và bộ nhớ cache Zalo PC trên máy.",
  },
  {
    title: "Xem trước kết quả",
    text: "Xem kết quả quét và dung lượng ước tính. Quét và xem trước miễn phí giúp bạn kiểm tra trước khi quyết định dọn.",
  },
  {
    title: "Chọn dữ liệu cần dọn",
    text: "Chọn nhóm dữ liệu (Ảnh, Video & Âm thanh) và mốc thời gian giữ lại. Kiểm tra kỹ trước khi xác nhận.",
  },
  {
    title: "Chọn phương thức dọn",
    text: "Đọc sự khác nhau giữa Dọn nhanh và Dọn an toàn bên dưới. Dung lượng có thể giải phóng phụ thuộc dữ liệu được chọn và phương thức dọn.",
  },
];

const faqs = [
  {
    question: "Tải và quét thử có miễn phí không?",
    answer:
      "Bạn có thể tải bộ cài, quét và xem trước miễn phí. Việc sử dụng các chức năng cần bản quyền tuân theo gói và điều kiện được công bố trong ứng dụng.",
  },
  {
    question: "Kích hoạt bản quyền ở đâu?",
    answer:
      "Thực hiện mua và kích hoạt bản quyền trong ứng dụng Zalo Clean theo hướng dẫn. Kích hoạt và thanh toán cần kết nối Internet; kiểm tra trạng thái giao dịch trước khi tiếp tục.",
  },
  {
    question: "Dọn an toàn khác Dọn nhanh thế nào?",
    answer:
      "Dọn an toàn chuyển dữ liệu đã chọn vào Thùng rác Windows, giữ cơ hội khôi phục trước khi làm trống Thùng rác. Dọn nhanh xóa trực tiếp; không thể khôi phục từ Thùng rác sau khi dọn.",
  },
  {
    question: "Vì sao Windows có thể cảnh báo khi mở bộ cài?",
    answer:
      "Ứng dụng hiện chưa có chữ ký số nên một số máy có thể hiện cảnh báo ứng dụng chưa được nhận diện. Cảnh báo không xác nhận ứng dụng an toàn; hãy kiểm tra nguồn tải và tên file trước khi quyết định chạy.",
  },
];

export default function DownloadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activePath="download" />

      <main className="flex-1">
        {/* Hero Band */}
        <section className="bg-warm-paper bg-v-watermark hairline-b py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-4 h-0.5 bg-blue-electric shrink-0" />
              <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                ZALO CLEAN BY VUVINA // WINDOWS x64 · {APP_TAG}
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink-black leading-[1.08]">
              Tải Zalo Clean cho Windows<span className="text-blue-electric">.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-on-surface-variant leading-relaxed">
              Quét và xem trước dữ liệu Zalo PC miễn phí. Kiểm tra kết quả, chọn phạm vi cần dọn và làm theo hướng dẫn trước khi xác nhận.
            </p>

            <MobileShareCta className="mt-7" />
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-4">
              <a
                href={DOWNLOAD_URL}
                className="hidden md:inline-flex items-center justify-center gap-2.5 bg-ink-black hover:bg-midnight text-white px-6 py-4 font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">download</span>
                <span>Tải Zalo Clean cho Windows x64</span>
              </a>
              <div className="font-mono text-xs text-outline">
                <div>Windows 10/11 (64-bit) · {INSTALLER_SIZE} · {APP_VERSION}</div>
                <div className="text-ink-black font-semibold mt-0.5">{INSTALLER_NAME}</div>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-on-surface-variant">
              Bản thử nghiệm. Ứng dụng hiện chưa có chữ ký số; hãy đọc hướng dẫn SmartScreen bên dưới trước khi mở bộ cài.
            </p>

            <nav
              aria-label="Hướng dẫn tải và sử dụng"
              className="mt-6 pt-5 hairline-t flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider font-semibold text-blue-electric"
            >
              <a href="#installation" className="hover:underline">01 // Cài đặt</a>
              <a href="#smartscreen" className="hover:underline">02 // SmartScreen</a>
              <a href="#user-guide" className="hover:underline">03 // Cách sử dụng</a>
              <a href="#faq" className="hover:underline">04 // Hỏi đáp</a>
            </nav>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 lg:py-16 space-y-14">
          {/* 1. Installation Steps */}
          <section id="installation" className="scroll-mt-24">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
              BƯỚC CÀI ĐẶT
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-black mt-1">
              Cài đặt trong 3 bước
            </h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {installationSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-surface-container-lowest hairline-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center bg-warm-paper hairline-all font-mono text-xs font-bold text-blue-electric mb-4">
                      {String(index + 1).padStart(2, "0")}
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
            <div className="flex items-center gap-2 mb-1.5">
              <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[18px]">info</span>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-electric">
                LƯU Ý KHI CÀI ĐẶT
              </p>
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-black">
              Windows hiển thị cảnh báo SmartScreen?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Zalo Clean hiện chưa có chữ ký số, vì vậy Windows có thể hiển thị cảnh báo khi mở bộ cài. Đây không nhất thiết là dấu hiệu ứng dụng không an toàn.
            </p>
            <ol className="mt-4 space-y-2.5 text-sm text-on-surface-variant">
              <li className="flex items-start gap-2.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-ink-black text-white font-mono text-xs font-bold mt-0.5">
                  1
                </span>
                <span>
                  Đảm bảo bạn tải ứng dụng từ <strong className="text-ink-black">zaloclean.com</strong> (nguồn GitHub Releases chính thức).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-ink-black text-white font-mono text-xs font-bold mt-0.5">
                  2
                </span>
                <span>
                  Nếu tin tưởng nguồn tải, chọn <strong className="text-ink-black">More info</strong> →{" "}
                  <strong className="text-ink-black">Run anyway</strong> khi Windows cho phép.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center bg-ink-black text-white font-mono text-xs font-bold mt-0.5">
                  3
                </span>
                <span>
                  Nếu Windows hoặc phần mềm bảo mật báo phát hiện mã độc, không tiếp tục cài đặt.
                </span>
              </li>
            </ol>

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

            <div className="mt-5 pt-4 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-sm text-on-surface-variant">
              <div className="flex items-center gap-1.5 font-medium text-ink-black">
                <span aria-hidden="true" className="material-symbols-outlined text-[16px] text-blue-electric">
                  check_circle
                </span>
                <span>Không cần tắt Windows Defender hay SmartScreen.</span>
              </div>
              <a
                href="https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-blue-electric hover:underline font-medium"
              >
                <span>Tìm hiểu thêm từ Microsoft</span>
                <span aria-hidden="true" className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>
          </section>

          {/* 3. Usage Guide */}
          <section id="user-guide" className="scroll-mt-24">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
              HƯỚNG DẪN SỬ DỤNG
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-black mt-1">
              Quét, xem trước rồi chọn cách dọn
            </h2>
            <ol className="mt-6 space-y-3">
              {usageSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 bg-surface-container-lowest hairline-all p-5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-warm-paper hairline-all font-mono text-xs font-bold text-blue-electric">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-ink-black">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Consistent order with Home: Quick Clean & Safe Clean */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="bg-surface-container-lowest border-2 border-ink-black p-6">
                <h3 className="font-heading text-lg font-bold text-ink-black">
                  Dọn nhanh · Xóa trực tiếp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  Xóa trực tiếp dữ liệu đã chọn, không chuyển qua Thùng rác. Chỉ xác nhận khi bạn đã kiểm tra và chắc chắn không cần giữ lại.
                </p>
                <p className="mt-3 font-mono text-xs font-semibold text-ink-black">
                  Không thể khôi phục từ Thùng rác sau khi dọn.
                </p>
              </div>
              <div className="bg-surface-container-lowest hairline-all p-6">
                <h3 className="font-heading text-lg font-bold text-blue-electric">
                  Dọn an toàn · Thùng rác
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  Chuyển dữ liệu đã chọn vào Thùng rác Windows. Bạn có thể khôi phục các tệp còn trong Thùng rác trước khi làm trống.
                </p>
                <p className="mt-3 font-mono text-xs font-semibold text-on-surface-variant">
                  Dung lượng ổ đĩa chỉ được giải phóng sau khi làm trống Thùng rác.
                </p>
              </div>
            </div>
          </section>

          {/* 4. FAQ */}
          <section id="faq" className="scroll-mt-24">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
              GIẢI ĐÁP
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-black mt-1">
              Câu hỏi thường gặp
            </h2>
            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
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

          {/* Support Callout (Midnight Navy) */}
          <section className="bg-midnight text-white p-6 sm:p-8 hairline-all-dark">
            <span className="font-mono text-xs uppercase tracking-widest text-inverse-primary font-semibold">
              HỖ TRỢ KỸ THUẬT
            </span>
            <h2 className="font-heading text-xl sm:text-2xl font-bold mt-1">
              Cần hỗ trợ khi tải hoặc sử dụng?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-white/80">
              Gửi câu hỏi tới{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-mono font-semibold text-inverse-primary hover:underline break-all"
              >
                {SUPPORT_EMAIL}
              </a>
              . Với cảnh báo Windows, vui lòng ghi lại nội dung cảnh báo và tên file bộ cài ({INSTALLER_NAME}) trước khi liên hệ.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
