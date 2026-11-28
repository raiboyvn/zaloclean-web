import type { Metadata } from "next";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "Không tìm thấy trang (404) | Zalo Clean",
  description: "Trang bạn tìm không tồn tại hoặc đã được chuyển sang địa chỉ khác.",
};

const secondaryLink =
  "inline-flex items-center justify-center px-6 py-4 bg-surface-container-lowest hairline-all text-ink-black font-heading text-xs uppercase tracking-widest font-semibold hover:bg-surface-container-high transition-colors";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activePath="policy" />
      <main className="flex-1 max-w-3xl w-full mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
          LỖI 404
        </span>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink-black mt-2 leading-[1.08]">
          Không tìm thấy trang<span className="text-blue-electric">.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-on-surface-variant leading-relaxed">
          Trang bạn tìm không tồn tại hoặc đã được chuyển sang địa chỉ khác.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-4 bg-ink-black hover:bg-midnight text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover"
          >
            Về trang chủ
          </Link>
          <Link href="/download" className={secondaryLink}>
            Tải Zalo Clean
          </Link>
          <Link href="/blog" className={secondaryLink}>
            Xem blog hướng dẫn
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
