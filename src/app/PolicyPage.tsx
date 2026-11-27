import type { ReactNode } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header activePath="policy" />
      <main className="flex-1 max-w-3xl w-full mx-auto px-5 sm:px-8 py-12 lg:py-16">
        <article className="bg-surface-container-lowest hairline-all p-6 sm:p-10 space-y-8">
          <div className="pb-6 hairline-b">
            <span className="font-mono text-xs uppercase tracking-widest text-blue-electric font-semibold">
              PHÁP LÝ &amp; CHÍNH SÁCH // ZALO CLEAN BY VUVINA
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-ink-black mt-2">
              {title}
            </h1>
          </div>
          <div className="space-y-6 text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
