import type { MetadataRoute } from "next";
import { getAllPosts, getPostModifiedDate } from "@/data/blogPosts";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Ngày nội dung của từng trang thay đổi gần nhất. Cập nhật khi sửa nội dung trang đó.
// Bài blog lấy ngày từ src/data/blogPosts.ts.
const PAGE_MODIFIED = {
  home: "2026-12-22",
  download: "2026-12-26",
  privacy: "2026-10-09",
  terms: "2026-11-28",
  disclaimer: "2026-12-22",
  about: "2026-12-22",
  versions: "2026-12-26",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPostDate = posts.map(getPostModifiedDate).sort().at(-1);

  return [
    { url: absoluteUrl("/"), lastModified: PAGE_MODIFIED.home, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/download/"), lastModified: PAGE_MODIFIED.download, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/blog/"), lastModified: latestPostDate, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/gioi-thieu/"), lastModified: PAGE_MODIFIED.about, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/phien-ban/"), lastModified: PAGE_MODIFIED.versions, changeFrequency: "monthly", priority: 0.6 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}/`),
      lastModified: getPostModifiedDate(post),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/privacy/"), lastModified: PAGE_MODIFIED.privacy },
    { url: absoluteUrl("/terms/"), lastModified: PAGE_MODIFIED.terms },
    { url: absoluteUrl("/disclaimer/"), lastModified: PAGE_MODIFIED.disclaimer },
  ];
}
