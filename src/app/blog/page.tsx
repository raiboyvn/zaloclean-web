import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/data/blogPosts";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Blog Zalo Clean — Hướng dẫn tối ưu & dọn dẹp Zalo PC",
  description:
    "Chuyên mục chia sẻ kinh nghiệm tối ưu ổ đĩa, kiểm tra cache và dọn dẹp media Zalo PC an toàn, bảo vệ dữ liệu trên máy tính Windows.",
  alternates: {
    canonical: "https://zaloclean.com/blog/",
  },
  openGraph: {
    title: "Blog Zalo Clean — Hướng dẫn tối ưu & dọn dẹp Zalo PC",
    description:
      "Chuyên mục chia sẻ kinh nghiệm tối ưu ổ đĩa, kiểm tra cache và dọn dẹp media Zalo PC an toàn, bảo vệ dữ liệu trên máy tính Windows.",
    url: "https://zaloclean.com/blog/",
    siteName: "Zalo Clean",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Blog Zalo Clean",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Zalo Clean — Hướng dẫn tối ưu & dọn dẹp Zalo PC",
    description:
      "Chuyên mục chia sẻ kinh nghiệm tối ưu ổ đĩa, kiểm tra cache và dọn dẹp media Zalo PC an toàn trên Windows.",
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Blog Zalo Clean",
    description:
      "Chuyên mục chia sẻ kinh nghiệm tối ưu ổ đĩa, kiểm tra cache và dọn dẹp media Zalo PC an toàn.",
    url: "https://zaloclean.com/blog",
    publisher: {
      "@type": "Organization",
      name: "Zalo Clean",
      url: "https://zaloclean.com",
      logo: {
        "@type": "ImageObject",
        url: "https://zaloclean.com/images/logo.png",
      },
    },
    hasPart: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      url: `https://zaloclean.com/blog/${post.slug}`,
      datePublished: post.publishedAt,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: "https://zaloclean.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://zaloclean.com/blog",
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header activePath="blog" />

      <main className="flex-1">
        <section className="bg-warm-paper bg-v-watermark hairline-b py-12 lg:py-16">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 font-mono text-xs text-outline flex items-center gap-2"
            >
              <Link href="/" className="hover:text-ink-black transition-colors">
                Trang chủ
              </Link>
              <span>/</span>
              <span className="font-semibold text-blue-electric">Blog</span>
            </nav>

            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-4 h-0.5 bg-blue-electric shrink-0" />
                <span className="font-mono text-xs uppercase tracking-widest text-on-surface-variant font-semibold">
                  KIẾN THỨC &amp; HƯỚNG DẪN // ZALO CLEAN BY VUVINA
                </span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-ink-black leading-[1.08]">
                Blog Zalo Clean<span className="text-blue-electric">.</span>
              </h1>
              <p className="mt-4 text-base sm:text-lg text-on-surface-variant leading-relaxed">
                Kinh nghiệm tối ưu dung lượng ổ đĩa, kiểm tra cache và dọn dẹp dữ liệu media Zalo PC an toàn, minh bạch trên Windows.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, idx) => (
              <article
                key={post.slug}
                className="card-arch bg-surface-container-lowest hairline-all p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs uppercase tracking-wider font-semibold px-2.5 py-1 bg-warm-paper hairline-all text-ink-black">
                      {String(idx + 1).padStart(2, "0")} // {post.category}
                    </span>
                    <span className="font-mono text-xs text-outline">{post.readingTime}</span>
                  </div>
                  <h2 className="font-heading text-xl font-bold text-ink-black group-hover:text-blue-electric transition-colors leading-snug mb-2.5">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 hairline-t flex items-center justify-between font-mono text-xs">
                  <span className="text-outline">{post.publishedAt}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-semibold text-blue-electric group-hover:text-secondary-container inline-flex items-center gap-1"
                  >
                    <span>Đọc bài viết</span>
                    <span aria-hidden="true" className="material-symbols-outlined text-[15px]">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
