import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/data/blogPosts";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Không tìm thấy bài viết — Zalo Clean",
    };
  }

  return {
    title: `${post.title} — Zalo Clean Blog`,
    description: post.description,
    alternates: {
      canonical: `https://zaloclean.com/blog/${post.slug}/`,
    },
    openGraph: {
      title: `${post.title} — Zalo Clean Blog`,
      description: post.description,
      url: `https://zaloclean.com/blog/${post.slug}/`,
      siteName: "Zalo Clean",
      locale: "vi_VN",
      type: "article",
      publishedTime: post.publishedAt,
      images: [
        {
          url: "/images/og-cover.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — Zalo Clean Blog`,
      description: post.description,
      images: ["/images/og-cover.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function renderTextWithLinks(text: string) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  if (!linkRegex.test(text)) {
    return text;
  }
  linkRegex.lastIndex = 0;
  const parts: (string | React.ReactNode)[] = [];
  let lastIndex = 0;
  let match;
  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const [, label, url] = match;
    parts.push(
      <Link
        key={match.index}
        href={url}
        className="font-semibold text-blue-electric hover:underline"
      >
        {label}
      </Link>
    );
    lastIndex = linkRegex.lastIndex;
  }
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }
  return parts;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = post.relatedSlugs
    .map((s) => getPostBySlug(s))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://zaloclean.com/blog/${post.slug}`,
    },
    author: {
      "@type": "Organization",
      name: "Zalo Clean",
      url: "https://zaloclean.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Zalo Clean",
      url: "https://zaloclean.com",
      logo: {
        "@type": "ImageObject",
        url: "https://zaloclean.com/images/logo.png",
      },
    },
    image: "https://zaloclean.com/images/og-cover.png",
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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://zaloclean.com/blog/${post.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-on-surface antialiased selection:bg-primary-fixed selection:text-on-primary-fixed flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Header activePath="blog" />

      {/* Article Container */}
      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14 w-full flex-1">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-outline flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-ink-black transition-colors">
            Trang chủ
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-ink-black transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="font-semibold text-blue-electric truncate max-w-[220px] sm:max-w-md">
            {post.title}
          </span>
        </nav>

        {/* Article Header */}
        <header className="mb-8 pb-8 hairline-b">
          <div className="flex items-center gap-2.5 mb-3 flex-wrap font-mono text-xs">
            <span className="font-semibold px-2.5 py-1 bg-warm-paper hairline-all text-ink-black uppercase tracking-wider">
              {post.category}
            </span>
            <span className="text-outline">Xuất bản: {post.publishedAt}</span>
            <span className="text-outline">·</span>
            <span className="text-outline">{post.readingTime} đọc</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl font-bold text-ink-black leading-tight mb-4">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed bg-warm-paper p-5 hairline-all border-l-2 border-l-blue-electric">
            {post.content.lead}
          </p>
        </header>

        {/* Article Body */}
        <article className="space-y-8 text-on-surface-variant leading-relaxed text-sm sm:text-base">
          {post.content.sections.map((section, idx) => (
            <section key={idx} className="space-y-3.5">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-black pt-2">
                {section.heading}
              </h2>

              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed">
                  {renderTextWithLinks(p)}
                </p>
              ))}

              {section.list && (
                <ul className="space-y-2 list-disc list-inside pl-1 text-ink-black">
                  {section.list.map((item, lIdx) => (
                    <li key={lIdx} className="leading-relaxed">
                      <span>{renderTextWithLinks(item)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.callout && (
                <div
                  className={`p-4 hairline-all text-xs sm:text-sm my-4 border-l-2 ${
                    section.callout.type === "warning"
                      ? "bg-[#FEF2F2] border-l-[#DC2626] text-ink-black"
                      : "bg-warm-paper border-l-blue-electric text-ink-black"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span aria-hidden="true"
                      className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                        section.callout.type === "warning" ? "text-[#DC2626]" : "text-blue-electric"
                      }`}
                    >
                      {section.callout.type === "warning" ? "warning" : "info"}
                    </span>
                    <span>{renderTextWithLinks(section.callout.text)}</span>
                  </div>
                </div>
              )}
            </section>
          ))}
        </article>

        {/* Soft CTA (Midnight Navy) */}
        <div className="mt-12 p-7 sm:p-8 bg-midnight text-white hairline-all-dark flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-inverse-primary font-semibold">
              ZALO CLEAN BY VUVINA
            </span>
            <h3 className="font-heading text-xl font-bold text-white mt-1 mb-2">
              Kiểm tra dung lượng Zalo PC trên máy tính của bạn
            </h3>
            <p className="text-sm text-white/75 max-w-md">
              Quét và xem trước dữ liệu media hoàn toàn miễn phí. Xử lý trực tiếp trên máy, bảo vệ quyền riêng tư.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 shrink-0">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-blue-electric hover:bg-secondary-container text-white font-heading text-xs uppercase tracking-widest font-semibold btn-offset-hover whitespace-nowrap"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[16px]">download</span>
              <span>Tải cho Windows</span>
            </Link>
            <Link
              href="/#comparison"
              className="inline-flex items-center justify-center px-5 py-3 bg-white/10 hover:bg-white/15 hairline-all-dark text-white font-heading text-xs uppercase tracking-widest font-semibold whitespace-nowrap transition-colors"
            >
              So sánh 2 chế độ
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <div className="mt-14 pt-8 hairline-t">
            <h3 className="font-heading text-lg font-bold text-ink-black mb-4">
              Bài viết liên quan
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="card-arch p-5 hairline-all bg-surface-container-lowest group flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider font-semibold text-blue-electric block mb-1.5">
                      {rel.category}
                    </span>
                    <h4 className="font-heading text-base font-bold text-ink-black group-hover:text-blue-electric transition-colors leading-snug">
                      {rel.title}
                    </h4>
                  </div>
                  <div className="mt-4 pt-3 hairline-t flex items-center justify-between font-mono text-xs text-outline">
                    <span>{rel.readingTime}</span>
                    <span className="text-blue-electric font-semibold">Đọc tiếp →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
