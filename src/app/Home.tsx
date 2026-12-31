import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileShareCta from "./components/MobileShareCta";
import { homeFaqs } from "@/data/faqs";
import { freeFeatures, paidFeatures, pricingTiers } from "@/data/pricing";
import { INSTALLER_SIZE } from "@/lib/release";

// Trang chủ viết cho người đọc lướt: mỗi khối một ý, không lặp lại, không từ kỹ thuật.
// Chi tiết nằm ở trang tải, trang giới thiệu và blog.

const benefits = [
  {
    icon: "speed",
    title: "Biết Zalo chiếm bao nhiêu",
    text: "Ảnh, video, file, bộ nhớ tạm: mỗi loại nặng bao nhiêu đều thấy rõ.",
  },
  {
    icon: "bolt",
    title: "Dọn xong, ổ đĩa trống ngay",
    text: "Chọn mục muốn dọn. Ảnh, video gần đây có thể giữ lại.",
  },
  {
    icon: "shield",
    title: "Tin nhắn chữ còn nguyên",
    text: "Không đọc tin nhắn, không cần đăng nhập Zalo, không gửi dữ liệu Zalo đi đâu.",
  },
];

const steps = [
  { title: "Quét", text: "Mở ứng dụng, xem Zalo đang chiếm bao nhiêu." },
  { title: "Chọn", text: "Tích những mục muốn dọn." },
  { title: "Dọn", text: "Thoát Zalo, bấm xác nhận là xong." },
];

const downloadButton =
  "hidden md:inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-ink-black hover:bg-midnight text-white font-heading text-base font-semibold btn-offset-hover whitespace-nowrap";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header isHome activePath="home" />

      <main className="flex-1">
        {/* 1. Sản phẩm là gì + nút tải + ảnh app */}
        <section id="dau-trang" className="pt-10 sm:pt-14 pb-14 lg:pb-20 bg-v-watermark hairline-b">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[60px] font-bold text-ink-black leading-[1.1]">
                <span className="block text-lg sm:text-xl font-semibold text-blue-electric leading-snug mb-3">
                  Phần mềm dọn dẹp Zalo PC
                </span>{" "}
                Zalo làm đầy ổ C? <br />Dọn gọn lại<span className="text-blue-electric">.</span>
              </h1>
              <p className="mt-5 text-lg text-on-surface-variant leading-relaxed text-balance">
                Xem Zalo đang chiếm bao nhiêu, chọn thứ không cần và xoá đi. Tin nhắn chữ vẫn còn nguyên.
              </p>
              <div className="mt-7 flex flex-col md:items-center gap-3">
                <MobileShareCta className="text-left" />
                <Link href="/download" className={downloadButton}>
                  <span aria-hidden="true" className="material-symbols-outlined text-[20px]">download</span>
                  <span>Tải miễn phí</span>
                </Link>
                <p className="hidden md:block text-sm text-on-surface-variant">
                  Cho Windows 10 và 11 · {INSTALLER_SIZE}
                </p>
              </div>
            </div>

            <div className="mt-10 lg:mt-12 max-w-4xl mx-auto">
              <div className="bg-surface-container-lowest hairline-all p-2">
                <Image
                  src="/images/zalo-clean-app-1-0-7.png"
                  alt="Giao diện Zalo Clean trên Windows: dung lượng Zalo PC đang chiếm, phần sẽ dọn và danh sách mục dọn"
                  width={1649}
                  height={1284}
                  priority
                  className="w-full h-auto object-contain block"
                />
              </div>
              <p className="text-center text-xs text-on-surface-variant mt-3">Số liệu minh hoạ</p>
            </div>
          </div>
        </section>

        {/* 2. Ba lợi ích */}
        <section id="features" className="scroll-mt-20 py-14 lg:py-18 bg-surface-container-lowest hairline-b">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-9 md:gap-12">
            {benefits.map((item) => (
              <div key={item.title}>
                <span aria-hidden="true" className="material-symbols-outlined text-[32px] text-blue-electric">
                  {item.icon}
                </span>
                <h2 className="mt-3 font-heading text-xl font-bold text-ink-black">{item.title}</h2>
                <p className="mt-2 text-base text-on-surface-variant leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Cách dùng */}
        <section id="workflow" className="scroll-mt-20 py-14 lg:py-18 bg-warm-paper hairline-b">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black">Dùng trong 3 bước</h2>
            <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-surface-container-lowest hairline-all p-6 flex md:block items-start gap-4"
                >
                  <span aria-hidden="true" className="font-heading text-3xl font-bold text-blue-electric leading-none">
                    {index + 1}
                  </span>
                  <div className="md:mt-4">
                    <h3 className="font-heading text-xl font-bold text-ink-black">{step.title}</h3>
                    <p className="mt-1.5 text-base text-on-surface-variant leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-base text-ink-black">
              <strong>Lưu ý:</strong> đã dọn là xoá hẳn. Ảnh, video, file nào còn cần, hãy lưu ra chỗ khác trước.
            </p>
          </div>
        </section>

        {/* 4. Giá */}
        <section id="pricing" className="scroll-mt-20 py-14 lg:py-18 bg-surface hairline-b">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black">
              Dọn cơ bản miễn phí. Dọn sâu từ 29.000đ
            </h2>
            <p className="mt-3 text-base text-on-surface-variant">Trả một lần, dùng trọn đời.</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface-container-lowest hairline-all p-6 sm:p-8">
                <h3 className="font-heading text-2xl font-bold text-ink-black">Miễn phí</h3>
                <FeatureList items={freeFeatures} />
              </div>
              <div className="bg-surface-container-lowest border-2 border-blue-electric p-6 sm:p-8">
                <h3 className="font-heading text-2xl font-bold text-ink-black">Bản quyền</h3>
                <FeatureList items={paidFeatures} />
                <dl className="mt-6 pt-5 hairline-t space-y-2.5">
                  {pricingTiers.map((tier) => (
                    <div key={tier.id} className="flex items-baseline justify-between gap-4">
                      <dt className="text-base text-on-surface-variant">{tier.label}</dt>
                      <dd className="font-heading text-xl font-bold text-ink-black whitespace-nowrap">{tier.price}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p className="mt-6 text-base text-on-surface-variant">
              Mua ngay trong ứng dụng: bấm <strong className="text-ink-black">Nâng cấp</strong>, quét mã bằng ứng dụng ngân hàng là dùng được.
            </p>
          </div>
        </section>

        {/* 5. Hỏi đáp */}
        <section id="faq" className="scroll-mt-20 py-14 lg:py-18 bg-surface-container-lowest hairline-b">
          <div className="max-w-[860px] mx-auto px-5 sm:px-8">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black">Hay được hỏi</h2>
            <div className="mt-7 hairline-t">
              {homeFaqs.map((item) => (
                <details key={item.id} id={item.id} className="group hairline-b py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-heading text-lg font-bold text-ink-black gap-4">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-blue-electric group-open:rotate-180 transition-transform shrink-0"
                    >
                      expand_more
                    </span>
                  </summary>
                  <p className="mt-3 text-base text-on-surface-variant leading-relaxed">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Tải */}
        <section id="download" className="scroll-mt-20 py-14 lg:py-18 bg-warm-paper bg-v-watermark">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center flex flex-col md:items-center gap-6">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ink-black">
              Xem thử Zalo đang chiếm bao nhiêu
            </h2>
            <MobileShareCta className="text-left" />
            <Link href="/download" className={downloadButton}>
              <span aria-hidden="true" className="material-symbols-outlined text-[20px]">download</span>
              <span>Tải miễn phí</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3 text-base text-on-surface-variant">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span aria-hidden="true" className="material-symbols-outlined text-blue-electric text-[20px] mt-0.5">
            check
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
