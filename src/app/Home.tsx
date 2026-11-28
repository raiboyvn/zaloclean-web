"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileShareCta from "./components/MobileShareCta";
import { APP_TAG, INSTALLER_SIZE } from "@/lib/release";

const faqs = [
  {
    id: "faq-1",
    question: "Zalo Clean có gửi dữ liệu của tôi lên mạng không?",
    answer:
      "Tuyệt đối không. Zalo Clean xử lý cục bộ trên máy tính. Dữ liệu quét và dọn trực tiếp trên máy, không upload lên máy chủ. Kết nối Internet chỉ sử dụng khi tạo thanh toán và kích hoạt license.",
  },
  {
    id: "faq-2",
    question: "Dọn an toàn khác gì với dọn nhanh?",
    answer:
      "Dọn nhanh xóa vĩnh viễn ảnh, video và âm thanh đã chọn theo mốc thời gian để giải phóng dung lượng ổ đĩa ngay, không chuyển qua Thùng rác. Dọn an toàn chuyển media đã chọn vào Thùng rác Windows để bạn có thể khôi phục trước khi làm trống Thùng rác; dung lượng ổ đĩa chỉ được giải phóng khi Thùng rác được làm trống.",
  },
  {
    id: "faq-3",
    question: "License có cần gia hạn hàng năm không?",
    answer:
      "Không. Tất cả các gói license của Zalo Clean đều là bản quyền trọn đời (Lifetime License). Bạn mua một lần và có quyền sử dụng vĩnh viễn trên số lượng thiết bị đã đăng ký mà không phát sinh thêm chi phí định kỳ.",
  },
  {
    id: "faq-4",
    question: "Sau khi kích hoạt có dùng offline được không?",
    answer:
      "Hoàn toàn được. Mã kích hoạt sau khi đã xác thực hợp lệ trên máy tính sẽ được lưu mã hóa cục bộ. Bạn có thể tiếp tục sử dụng bình thường ngay cả khi máy tính ở môi trường nội bộ doanh nghiệp không có Internet.",
  },
  {
    id: "faq-5",
    question: "Mua license ở đâu và thanh toán thế nào?",
    answer:
      "Bạn xem bảng giá trên website và thực hiện kích hoạt trực tiếp trong ứng dụng Zalo Clean. Ứng dụng tích hợp thanh toán tự động qua mã VietQR của tất cả ngân hàng Việt Nam, license được cấp và kích hoạt tự động ngay sau khi hoàn tất giao dịch.",
  },
  {
    id: "faq-6",
    question: "Không nhận được email license thì xử lý thế nào?",
    answer:
      "Vui lòng kiểm tra kỹ thư mục Spam / Hộp thư rác. Nếu bạn thanh toán trực tiếp qua VietQR trong app, ứng dụng sẽ tự động kích hoạt license tại chỗ mà không cần chờ email. Trường hợp cần trợ giúp, bạn có thể bấm 'Thử kích hoạt lại' hoặc liên hệ hỗ trợ kèm mã giao dịch.",
  },
];

const pricingTiers = [
  {
    id: "1-device",
    kicker: "CÁ NHÂN CƠ BẢN",
    title: "1 Thiết bị",
    price: "29.000đ",
    featured: false,
    cta: "Chọn gói 1 máy",
    features: [
      "Bản quyền trọn đời cho 01 máy tính Windows",
      "Cập nhật miễn phí các bản nâng cấp",
      "Dùng offline sau khi kích hoạt license",
    ],
  },
  {
    id: "3-devices",
    kicker: "PHỔ BIẾN NHẤT",
    badge: "GIA ĐÌNH & CÔNG VIỆC",
    title: "3 Thiết bị",
    price: "87.000đ",
    featured: true,
    cta: "Chọn gói 3 máy",
    features: [
      "Bản quyền trọn đời cho 03 máy tính (PC & Laptop)",
      "Cập nhật miễn phí các bản nâng cấp",
      "Kích hoạt tự động qua VietQR, dùng offline",
    ],
  },
  {
    id: "5-devices",
    kicker: "NHÓM / VĂN PHÒNG NHỎ",
    title: "5 Thiết bị",
    price: "145.000đ",
    featured: false,
    cta: "Chọn gói 5 máy",
    features: [
      "Bản quyền trọn đời cho 05 máy tính Windows",
      "Phù hợp văn phòng kế toán, studio, team dự án",
      "Dùng offline sau khi kích hoạt license",
    ],
  },
];

export default function Home() {
  const [selectedTier, setSelectedTier] = useState(pricingTiers[1]);

  function handleSelectTier(tier: (typeof pricingTiers)[number]) {
    setSelectedTier(tier);
    const target = document.getElementById("thanh-toan");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* 1. Unified Sticky Header */}
      <Header isHome activePath="home" />

      <main className="flex-1">
        {/* 2. Architectural Hero */}
        <section
          id="dau-trang"
          className="relative pt-10 sm:pt-14 lg:pt-18 pb-14 lg:pb-20 bg-v-watermark hairline-b"
        >
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <span className="w-4 h-0.5 bg-blue-electric shrink-0" />
              <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                SẢN PHẨM CỦA VUVINA // WINDOWS 10 &amp; 11 (64-BIT) · {APP_TAG}
              </span>
            </div>

            {/* Split Headline & CTAs */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12 lg:mb-14">
              <div className="lg:col-span-8">
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-[64px] font-bold text-ink-black leading-[1.06] mb-5">
                  Dọn Zalo PC gọn hơn.
                  <br />
                  An toàn hơn<span className="text-blue-electric">.</span>
                </h1>
                <p className="text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                  Quét dung lượng cache và xem trước dữ liệu media (ảnh, video, âm thanh) Zalo PC trực tiếp trên máy tính Windows. Giải phóng từ vài GB đến hàng chục GB media tùy dữ liệu trên máy.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <MobileShareCta className="sm:flex-1" />
                <Link
                  href="/download"
                  className="hidden md:inline-flex items-center justify-between px-6 py-4 bg-ink-black hover:bg-midnight text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover"
                >
                  <span>
                    Tải Zalo Clean{" "}
                    <span className="font-mono opacity-75">(x64 · {INSTALLER_SIZE})</span>
                  </span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px]">download</span>
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-between px-6 py-4 bg-surface-container-lowest hairline-all hover:bg-surface-container-high text-ink-black font-heading text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  <span>Bảng giá trọn đời từ 29.000đ</span>
                  <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-blue-electric">
                    arrow_downward
                  </span>
                </a>
              </div>
            </div>

            {/* 3 Editorial Metric Pillars (VUVINA Signature) */}
            <div className="grid grid-cols-1 md:grid-cols-3 bg-surface-container-lowest hairline-all divide-y md:divide-y-0 md:divide-x divide-outline-variant/40 mb-12 lg:mb-14">
              <div className="p-6 lg:p-7 hover:bg-warm-paper transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading text-2xl font-bold text-blue-electric">01</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-outline font-semibold">
                    XỬ LÝ CỤC BỘ
                  </span>
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-black mb-1.5">
                  100% trực tiếp trên máy
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Tương thích Windows 10, 11 (64-bit). Quét và dọn trực tiếp trên ổ cứng, không cần đăng nhập Zalo.
                </p>
              </div>
              <div className="p-6 lg:p-7 hover:bg-warm-paper transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading text-2xl font-bold text-blue-electric">02</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-outline font-semibold">
                    XEM TRƯỚC MINH BẠCH
                  </span>
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-black mb-1.5">
                  Chọn đúng media &amp; mốc thời gian
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Phân loại Ảnh, Video &amp; Âm thanh theo mốc 30 ngày, 90 ngày, 1 năm và xem dung lượng ước tính trước khi dọn.
                </p>
              </div>
              <div className="p-6 lg:p-7 hover:bg-warm-paper transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-heading text-2xl font-bold text-blue-electric">03</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-outline font-semibold">
                    BẢN QUYỀN TRỌN ĐỜI
                  </span>
                </div>
                <h2 className="font-heading text-lg font-bold text-ink-black mb-1.5">
                  Quét miễn phí · Dùng offline
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Tải và quét xem trước miễn phí. Mua license 1 lần qua VietQR, tự động kích hoạt ngay trong ứng dụng.
                </p>
              </div>
            </div>

            {/* Real App Screenshot in Architectural Frame */}
            <div className="max-w-5xl mx-auto">
              <div className="bg-surface-container-lowest hairline-all p-2 sm:p-3">
                <div className="bg-midnight text-white px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-electric inline-block" />
                    ZALO CLEAN — WINDOWS DESKTOP ({APP_TAG})
                  </span>
                  <span className="text-white/60">LOCAL SCAN ENGINE · NO CLOUD UPLOAD</span>
                </div>
                <div className="border-t border-outline-variant/30 bg-surface-container-lowest">
                  <Image
                    src="/images/zalo-clean-app.png"
                    alt="Ảnh chụp thực tế giao diện ứng dụng Zalo Clean trên Windows"
                    width={1768}
                    height={1248}
                    priority
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>
              <p className="text-center font-mono text-xs text-outline mt-3">
                Ảnh chụp thực tế giao diện ứng dụng Zalo Clean trên Windows
              </p>
            </div>
          </div>
        </section>

        {/* 3. Key Benefits (#features) */}
        <section id="features" className="py-16 lg:py-20 bg-surface-container-lowest hairline-b">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 hairline-b">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                  LỢI ÍCH CỐT LÕI
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black mt-1">
                  Dọn dẹp rõ ràng, không gây lo lắng
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant max-w-md">
                Thiết kế riêng cho người dùng văn phòng và chuyên gia sử dụng Zalo PC thường xuyên trong công việc.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card-arch bg-surface hairline-all p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 bg-surface-container-lowest hairline-all text-blue-electric flex items-center justify-center mb-5">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">speed</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-ink-black mb-2.5">
                    Quét nhanh &amp; An toàn
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Tự động tìm kiếm và thống kê dung lượng media (ảnh, video, âm thanh) cùng bộ nhớ cache Zalo PC trên Windows mà không ảnh hưởng đến ứng dụng.
                  </p>
                </div>
              </div>

              <div className="card-arch bg-surface hairline-all p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 bg-surface-container-lowest hairline-all text-blue-electric flex items-center justify-center mb-5">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">preview</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-ink-black mb-2.5">
                    Xem trước theo media &amp; thời gian
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Phân loại rõ ràng theo Hình ảnh, Video &amp; Âm thanh; chọn mốc thời gian giữ lại (30 ngày, 90 ngày, 1 năm...) và xem dung lượng ước tính có thể dọn.
                  </p>
                </div>
              </div>

              <div className="card-arch bg-surface hairline-all p-7 flex flex-col justify-between">
                <div>
                  <div className="w-11 h-11 bg-surface-container-lowest hairline-all text-blue-electric flex items-center justify-center mb-5">
                    <span aria-hidden="true" className="material-symbols-outlined text-[24px]">restore_from_trash</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-ink-black mb-2.5">
                    Dọn nhanh hoặc Dọn an toàn
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Linh hoạt chọn xóa trực tiếp để giải phóng ổ cứng ngay lập tức, hoặc chuyển vào Thùng rác Windows để giữ cơ hội khôi phục khi cần.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Workflow (#workflow) */}
        <section id="workflow" className="py-16 lg:py-20 bg-warm-paper hairline-b">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-10 hairline-b">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                  CÁCH THỨC HOẠT ĐỘNG
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black mt-1">
                  Quy trình 3 bước minh bạch
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant max-w-md">
                Quét dung lượng, xem kết quả theo nhóm dữ liệu và chọn chế độ dọn phù hợp. Bạn luôn xác nhận trước khi bắt đầu dọn.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: "01",
                  title: "Quét dung lượng đang chiếm",
                  body: "Kiểm tra dung lượng dữ liệu media và bộ nhớ cache Zalo PC trên máy tính Windows.",
                  tag: "QUÉT MIỄN PHÍ",
                },
                {
                  num: "02",
                  title: "Xem trước theo nhóm dữ liệu",
                  body: "Chọn ảnh hoặc video & âm thanh cùng mốc thời gian giữ lại; xem dung lượng ước tính có thể dọn.",
                  tag: "KHÔNG CHẠM TIN NHẮN",
                },
                {
                  num: "03",
                  title: "Chọn dọn nhanh hoặc an toàn",
                  body: "Dọn nhanh để xóa trực tiếp hoặc Dọn an toàn để chuyển media đã chọn vào Thùng rác Windows.",
                  tag: "XÁC NHẬN TRƯỚC KHI DỌN",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="card-arch bg-surface-container-lowest hairline-all p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-heading text-4xl font-bold text-outline-variant mb-4">
                      {step.num}
                    </div>
                    <h3 className="font-heading text-xl font-bold text-ink-black mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{step.body}</p>
                  </div>
                  <div className="mt-6 pt-4 hairline-t flex items-center justify-between font-mono text-xs text-outline">
                    <span>{step.tag}</span>
                    <span className="w-2 h-2 bg-blue-electric" />
                  </div>
                </div>
              ))}
            </div>

            {/* Callout Bar */}
            <div className="mt-8 bg-surface-container-lowest hairline-all p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 bg-midnight text-white flex items-center justify-center shrink-0">
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px] text-inverse-primary">
                    thumb_up
                  </span>
                </div>
                <div>
                  <div className="font-heading text-base font-bold text-ink-black">
                    Xem trước rồi mới quyết định
                  </div>
                  <div className="text-xs sm:text-sm text-on-surface-variant">
                    Xem dung lượng ước tính theo từng nhóm media trước khi bạn quyết định dọn.
                  </div>
                </div>
              </div>
              <Link
                href="/download"
                className="inline-flex items-center gap-2 font-heading text-xs uppercase tracking-widest font-semibold text-blue-electric hover:text-secondary-container shrink-0"
              >
                <span>Trải nghiệm quét thử miễn phí</span>
                <span aria-hidden="true" className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Comparison (#comparison) — Clean Architectural Cards, No Muddy Glow */}
        <section id="comparison" className="py-16 lg:py-20 bg-surface hairline-b">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                CƠ CHẾ BẢO VỆ
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black mt-1 mb-2">
                Chọn cách dọn phù hợp với bạn
              </h2>
              <p className="text-sm text-on-surface-variant">
                Zalo Clean mang đến 2 phương thức dọn dẹp linh hoạt tùy theo mức độ quan trọng của tệp dữ liệu.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Option 1: Quick Clean */}
              <div className="bg-surface-container-lowest border-2 border-ink-black p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                      PHƯƠNG THỨC 01
                    </span>
                    <span className="px-2.5 py-1 bg-ink-black text-white font-mono text-xs uppercase tracking-wider font-semibold">
                      Giải phóng ngay
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-ink-black mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="material-symbols-outlined text-blue-electric">bolt</span>
                    Dọn nhanh
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-5 leading-relaxed">
                    Xóa vĩnh viễn ảnh, video và âm thanh đã chọn theo mốc thời gian để giải phóng dung lượng ổ đĩa ngay lập tức.
                  </p>
                  <ul className="space-y-2.5 border-t border-outline-variant/40 pt-4 text-sm text-on-surface-variant">
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[18px]">
                        check_circle
                      </span>
                      <span>Chỉ dọn đúng nhóm media bạn đã chọn.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[18px]">
                        check_circle
                      </span>
                      <span>Không chuyển qua Thùng rác, giải phóng ổ C ngay.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-outline">
                      <span aria-hidden="true" className="material-symbols-outlined text-outline text-[18px]">info</span>
                      <span>Không thể khôi phục từ Thùng rác sau khi dọn.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 hairline-t font-mono text-xs text-ink-black font-semibold">
                  Dành cho: Khi bạn đã kiểm tra kỹ và chắc chắn không cần giữ lại.
                </div>
              </div>

              {/* Option 2: Safe Clean */}
              <div className="bg-surface-container-lowest hairline-all p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs uppercase tracking-widest text-outline font-semibold">
                      PHƯƠNG THỨC 02
                    </span>
                    <span className="px-2.5 py-1 bg-blue-electric/10 border border-blue-electric/30 text-secondary-container font-mono text-xs uppercase tracking-wider font-semibold">
                      Có thể khôi phục
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-ink-black mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="material-symbols-outlined text-ink-black">security</span>
                    Dọn an toàn
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-5 leading-relaxed">
                    Chuyển media đã chọn vào Thùng rác Windows thay vì xóa vĩnh viễn để bạn giữ cơ hội khôi phục.
                  </p>
                  <ul className="space-y-2.5 border-t border-outline-variant/40 pt-4 text-sm text-on-surface-variant">
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[18px]">
                        check_circle
                      </span>
                      <span>Có thể khôi phục các tệp còn trong Thùng rác Windows.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[18px]">
                        check_circle
                      </span>
                      <span>Dung lượng ổ đĩa được giải phóng khi bạn làm trống Thùng rác.</span>
                    </li>
                    <li className="flex items-start gap-2.5 text-outline">
                      <span aria-hidden="true" className="material-symbols-outlined text-outline text-[18px]">info</span>
                      <span>Sau khi làm trống Thùng rác, không thể khôi phục từ đó.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-6 pt-4 hairline-t font-mono text-xs text-on-surface-variant">
                  Dành cho: Khi bạn muốn giữ thêm lớp dự phòng trước khi xóa hẳn.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Pricing (#pricing) + Interactive Tier-Linked VietQR Box */}
        <section id="pricing" className="py-16 lg:py-20 bg-warm-paper hairline-b">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                CHI PHÍ MỘT LẦN
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black mt-1 mb-3">
                License trọn đời — Mua một lần, dùng vĩnh viễn
              </h2>
              <p className="text-sm text-on-surface-variant">
                Không phí gia hạn định kỳ hàng tháng hay hàng năm. Kích hoạt tự động qua VietQR ngay trong ứng dụng.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {pricingTiers.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                if (tier.featured) {
                  return (
                    <div
                      key={tier.id}
                      className="bg-midnight text-white border-2 border-blue-electric p-7 flex flex-col justify-between relative shadow-2xl lg:-translate-y-2"
                    >
                      {tier.badge && (
                        <div className="absolute -top-3.5 left-6 bg-blue-electric text-white font-mono text-xs uppercase tracking-widest font-bold px-3 py-1">
                          {tier.badge}
                        </div>
                      )}
                      <div>
                        <span className="font-mono text-xs uppercase tracking-widest text-inverse-primary">
                          {tier.kicker}
                        </span>
                        <h3 className="font-heading text-2xl font-bold text-white mt-1">
                          {tier.title}
                        </h3>
                        <div className="mt-4 mb-6 flex items-baseline gap-1.5 whitespace-nowrap">
                          <span className="font-heading text-3xl sm:text-4xl font-bold text-white">
                            {tier.price}
                          </span>
                          <span className="font-mono text-xs text-white/65">/ trọn đời</span>
                        </div>
                        <ul className="space-y-3 text-sm text-white/85 border-t border-white/15 pt-5">
                          {tier.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <span aria-hidden="true" className="material-symbols-outlined text-inverse-primary text-[18px]">
                                check
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectTier(tier)}
                        className="mt-8 w-full py-3.5 bg-blue-electric hover:bg-secondary-container text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover"
                      >
                        {tier.cta} →
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={tier.id}
                    className={`bg-surface-container-lowest p-7 flex flex-col justify-between transition-colors ${
                      isSelected ? "border-2 border-blue-electric" : "hairline-all hover:border-blue-electric/60"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-outline">
                        {tier.kicker}
                      </span>
                      <h3 className="font-heading text-2xl font-bold text-ink-black mt-1">
                        {tier.title}
                      </h3>
                      <div className="mt-4 mb-6 flex items-baseline gap-1.5 whitespace-nowrap">
                        <span className="font-heading text-3xl sm:text-4xl font-bold text-ink-black">
                          {tier.price}
                        </span>
                        <span className="font-mono text-xs text-outline">/ trọn đời</span>
                      </div>
                      <ul className="space-y-3 text-sm text-on-surface-variant border-t border-outline-variant/40 pt-5">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[18px]">
                              check
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectTier(tier)}
                      className="mt-8 w-full py-3.5 bg-warm-paper hover:bg-ink-black hover:text-white hairline-all text-ink-black font-heading text-xs uppercase tracking-widest font-semibold transition-colors"
                    >
                      {tier.cta} →
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Interactive In-App VietQR Activation Guide */}
            <div
              id="thanh-toan"
              className="mt-10 bg-surface-container-lowest hairline-all p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 hairline-b">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                    KÍCH HOẠT TRONG ỨNG DỤNG · VIETQR
                  </span>
                  <h3 className="font-heading text-xl font-bold text-ink-black mt-1">
                    Luồng mua &amp; kích hoạt bản quyền
                  </h3>
                </div>
                <div
                  className="px-3.5 py-2 bg-midnight text-white font-mono text-xs shrink-0"
                  aria-live="polite"
                >
                  Đang chọn:{" "}
                  <strong className="text-inverse-primary">
                    {selectedTier.title} — {selectedTier.price}
                  </strong>
                </div>
              </div>

              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-on-surface-variant">
                <li className="bg-warm-paper hairline-all p-4">
                  <strong className="block font-mono text-xs text-blue-electric mb-1.5">
                    01 // TẢI ỨNG DỤNG
                  </strong>
                  Tải và cài đặt Zalo Clean cho Windows x64 từ trang tải chính thức.
                </li>
                <li className="bg-warm-paper hairline-all p-4">
                  <strong className="block font-mono text-xs text-blue-electric mb-1.5">
                    02 // MỞ KÍCH HOẠT
                  </strong>
                  Mở ứng dụng, nhấn <strong className="text-ink-black">&quot;Kích hoạt bản quyền&quot;</strong> ở góc trên hoặc sau khi quét dữ liệu.
                </li>
                <li className="bg-warm-paper hairline-all p-4">
                  <strong className="block font-mono text-xs text-blue-electric mb-1.5">
                    03 // QUÉT VIETQR
                  </strong>
                  Chọn gói{" "}
                  <strong className="text-ink-black">
                    {selectedTier.title} ({selectedTier.price})
                  </strong>{" "}
                  và quét mã bằng ứng dụng ngân hàng.
                </li>
                <li className="bg-warm-paper hairline-all p-4">
                  <strong className="block font-mono text-xs text-blue-electric mb-1.5">
                    04 // DÙNG OFFLINE
                  </strong>
                  License được cấp tự động ngay trên máy và lưu mã hóa cục bộ để dùng offline.
                </li>
              </ol>

              <div className="mt-6 pt-5 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs text-outline">
                  Chưa có ứng dụng trên máy? Quét &amp; xem trước miễn phí trước khi mua.
                </span>
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-ink-black hover:bg-midnight text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-[16px]">download</span>
                  <span>Tải bộ cài Zalo Clean ({APP_TAG})</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Privacy & Security (#security — Midnight Navy) */}
        <section id="security" className="py-16 lg:py-20 bg-midnight text-white">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-2xl mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-inverse-primary font-semibold">
                BẢO MẬT TỐI ĐA
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-1 mb-3">
                Quyền riêng tư là mặc định — Xử lý trực tiếp trên máy
              </h2>
              <p className="text-sm text-white/75">
                Zalo Clean quét và dọn dữ liệu Zalo PC trực tiếp trên máy tính của bạn. Dữ liệu quét không bao giờ được tải lên máy chủ.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 hairline-all-dark bg-white/5">
                <div className="font-mono text-xs text-inverse-primary mb-2.5">01 // LOCAL ONLY</div>
                <h3 className="font-heading text-xl font-bold mb-2">Dữ liệu xử lý trên máy</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Dữ liệu Zalo PC được quét và dọn trực tiếp trên máy tính của bạn, không upload lên máy chủ trung gian.
                </p>
              </div>
              <div className="p-7 hairline-all-dark bg-white/5">
                <div className="font-mono text-xs text-inverse-primary mb-2.5">02 // NO LOGIN</div>
                <h3 className="font-heading text-xl font-bold mb-2">Không đọc tin nhắn &amp; danh bạ</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Bảo vệ tối đa quyền riêng tư. Không đọc tin nhắn văn bản, danh bạ hay lịch sử trò chuyện. Không yêu cầu đăng nhập Zalo.
                </p>
              </div>
              <div className="p-7 hairline-all-dark bg-white/5">
                <div className="font-mono text-xs text-inverse-primary mb-2.5">03 // OFFLINE READY</div>
                <h3 className="font-heading text-xl font-bold mb-2">Sử dụng hoàn toàn Offline</h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Sau khi kích hoạt bản quyền, ứng dụng có thể tiếp tục quét và dọn offline mà không cần duy trì kết nối Internet.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. FAQ (#faq) */}
        <section id="faq" className="py-16 lg:py-20 bg-surface hairline-b">
          <div className="max-w-[960px] mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                GIẢI ĐÁP THẮC MẮC
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black mt-1 mb-2">
                Câu hỏi thường gặp
              </h2>
              <p className="text-sm text-on-surface-variant">
                Những điều bạn hay quan tâm nhất trước khi tải và sử dụng Zalo Clean.
              </p>
            </div>

            <div className="space-y-3">
              {faqs.map((item) => (
                <details
                  key={item.id}
                  id={item.id}
                  className="group bg-surface-container-lowest hairline-all p-5 sm:p-6 open:bg-warm-paper transition-colors"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none font-heading text-base sm:text-lg font-bold text-ink-black gap-4">
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-blue-electric group-open:rotate-180 transition-transform shrink-0">
                      expand_more
                    </span>
                  </summary>
                  <div className="mt-3 text-sm text-on-surface-variant leading-relaxed">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Final CTA Banner (#download) */}
        <section id="download" className="py-16 lg:py-20 bg-warm-paper bg-v-watermark">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
                SẴN SÀNG TRẢI NGHIỆM
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black mt-1 mb-3">
                Sẵn sàng cho một chiếc máy tính gọn gàng hơn<span className="text-blue-electric">.</span>
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Dung lượng {INSTALLER_SIZE} · Dành cho Windows 10 &amp; 11{" "}
                <span className="whitespace-nowrap">(64-bit)</span> · Quét và xem trước miễn phí.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <MobileShareCta className="sm:flex-1" />
              <Link
                href="/download"
                className="hidden md:inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-ink-black hover:bg-midnight text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover whitespace-nowrap"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-[18px]">download</span>
                <span>Tải Zalo Clean ({APP_TAG})</span>
              </Link>
              <a
                href="#faq"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-surface-container-lowest hairline-all hover:bg-surface-container-high text-ink-black font-heading text-xs uppercase tracking-widest font-semibold whitespace-nowrap transition-colors"
              >
                <span>Xem giải đáp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 10. Midnight Navy VUVINA Footer */}
      <Footer />
    </div>
  );
}
