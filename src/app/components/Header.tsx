"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { APP_TAG } from "@/lib/release";

interface HeaderProps {
  isHome?: boolean;
  activePath?: "home" | "download" | "blog" | "policy";
}

export default function Header({ isHome = false, activePath = "home" }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const prefix = isHome ? "" : "/";
  const navItems = [
    { label: "Tính năng", href: `${prefix}#features` },
    { label: "Quy trình", href: `${prefix}#workflow` },
    { label: "Cách dọn", href: `${prefix}#comparison` },
    { label: "Bảng giá", href: `${prefix}#pricing` },
    { label: "Bảo mật", href: `${prefix}#security` },
    { label: "Hỏi đáp", href: `${prefix}#faq` },
  ];

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md hairline-b">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-[74px] flex items-center justify-between gap-4">
        {/* Brand: Real Zalo Clean Product Logo + BY VUVINA */}
        <Link
          href={isHome ? "#dau-trang" : "/"}
          className="flex items-center gap-2.5 shrink-0 focus:outline-none group"
          aria-label="Zalo Clean by VUVINA — Trang chủ"
        >
          <Image
            src="/images/logo.png"
            alt="Zalo Clean Logo"
            width={36}
            height={36}
            priority
            className="w-9 h-9 object-contain shrink-0"
          />
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg font-bold text-ink-black tracking-tight whitespace-nowrap">
              Zalo Clean
            </span>
            <span className="hidden sm:inline-block lg:hidden xl:inline-block font-mono text-xs font-semibold uppercase tracking-widest text-outline pl-2.5 border-l border-outline-variant whitespace-nowrap">
              BY VUVINA · {APP_TAG}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-5 xl:gap-6 font-heading text-xs font-semibold uppercase tracking-wider text-on-surface-variant"
          aria-label="Điều hướng chính"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="py-1.5 hover:text-ink-black transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/blog"
            className={`py-1.5 transition-colors whitespace-nowrap relative ${
              activePath === "blog"
                ? "text-blue-electric font-bold after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-blue-electric"
                : "text-blue-electric hover:text-secondary-container"
            }`}
          >
            Blog
          </Link>
        </nav>

        {/* Trailing CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            href="/download"
            aria-current={activePath === "download" ? "page" : undefined}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover whitespace-nowrap bg-ink-black text-white hover:bg-midnight"
          >
            <span>Tải cho Windows</span>
            <span aria-hidden="true" className="material-symbols-outlined text-[16px]">download</span>
          </Link>

          <button
            type="button"
            className="lg:hidden w-10 h-10 flex items-center justify-center hairline-all bg-surface-container-lowest text-ink-black hover:bg-surface-container transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Mở menu điều hướng"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-warm-paper hairline-b px-5 py-5 shadow-xl"
        >
          <div className="flex flex-col gap-1 font-heading text-xs uppercase tracking-wider">
            {navItems.map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-2 border-b border-outline-variant/40 flex items-center justify-between text-ink-black hover:text-blue-electric transition-colors"
              >
                <span>
                  <span className="font-mono text-outline mr-2">
                    {String(idx + 1).padStart(2, "0")} {"//"}
                  </span>
                  {item.label}
                </span>
                <span aria-hidden="true" className="material-symbols-outlined text-sm text-outline">
                  arrow_forward
                </span>
              </Link>
            ))}
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3 px-2 border-b border-outline-variant/40 flex items-center justify-between text-blue-electric font-bold"
            >
              <span>
                <span className="font-mono mr-2">07 //</span>Blog hướng dẫn
              </span>
              <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
            <Link
              href="/download"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 w-full py-3.5 bg-ink-black hover:bg-midnight text-white text-center font-heading text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2"
            >
              <span>Tải Zalo Clean ({APP_TAG})</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">download</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
