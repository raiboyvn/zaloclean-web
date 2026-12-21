import Image from "next/image";
import Link from "next/link";
import { APP_TAG, SUPPORT_EMAIL } from "@/lib/release";
import { NON_AFFILIATION_NOTICE, VUVINA_STATUS } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="bg-midnight text-white hairline-t-dark">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/12">
          {/* Col 1: Brand — VUVINA + Real Zalo Clean Logo */}
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <a
                href="https://vuvina.vn/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VUVINA"
                className="inline-flex items-center"
              >
                <Image
                  src="/images/vuvina-logo-dark.svg"
                  alt="VUVINA"
                  width={104}
                  height={31}
                  className="h-7 w-auto"
                />
              </a>
              <span className="inline-flex items-center gap-2 border-l border-white/20 pl-3">
                <Image
                  src="/images/logo.png"
                  alt="Zalo Clean Logo"
                  width={26}
                  height={26}
                  className="w-6 h-6 object-contain"
                />
                <span className="font-heading text-sm font-bold text-white tracking-tight">
                  Zalo Clean
                </span>
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              Zalo Clean là tiện ích quét, xem trước và dọn dẹp dữ liệu Zalo PC an toàn cho Windows, được phát triển và cung cấp bởi{" "}
              <a
                href="https://vuvina.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-semibold hover:text-inverse-primary transition-colors"
              >
                VUVINA
              </a>{" "}
              — {VUVINA_STATUS}.
            </p>
          </div>

          {/* Col 2: Product & VUVINA Ecosystem */}
          <div className="md:col-span-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-inverse-primary mb-3.5">
              Sản phẩm &amp; Hệ sinh thái
            </div>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link className="hover:text-white transition-colors" href="/download">
                  Tải Zalo Clean (Windows)
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/blog">
                  Blog hướng dẫn
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/gioi-thieu">
                  Giới thiệu Zalo Clean
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/phien-ban">
                  Các phiên bản
                </Link>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors"
                  href="https://vuvina.vn/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  VUVINA Web Studio ↗
                </a>
              </li>
              <li>
                <a
                  className="hover:text-white transition-colors"
                  href="https://skills.vuvina.vn/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  AI Master Skill ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Support */}
          <div className="md:col-span-4">
            <div className="font-mono text-xs font-semibold uppercase tracking-widest text-inverse-primary mb-3.5">
              Pháp lý &amp; Hỗ trợ
            </div>
            <ul className="space-y-2.5 text-sm text-white/75 mb-4">
              <li>
                <Link className="hover:text-white transition-colors" href="/privacy">
                  Chính sách quyền riêng tư
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/terms">
                  Điều khoản dịch vụ
                </Link>
              </li>
              <li>
                <Link className="hover:text-white transition-colors" href="/disclaimer">
                  Tuyên bố miễn trừ
                </Link>
              </li>
            </ul>
            <a
              className="font-mono text-xs font-semibold text-inverse-primary hover:underline inline-flex items-center gap-1.5 break-all"
              href={`mailto:${SUPPORT_EMAIL}`}
              dangerouslySetInnerHTML={{
                __html: `<span aria-hidden="true" class="material-symbols-outlined text-[15px]">mail</span><!--email_off-->${SUPPORT_EMAIL}<!--/email_off-->`,
              }}
            />
          </div>
        </div>

        <p className="py-5 border-b border-white/12 text-xs text-white/65 leading-relaxed">
          {NON_AFFILIATION_NOTICE}
        </p>

        {/* Footer Bottom */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs text-white/50">
          <span>© 2026 Zalo Clean by VUVINA. All rights reserved.</span>
          <span>zaloclean.com · {APP_TAG}</span>
        </div>
      </div>
    </footer>
  );
}
