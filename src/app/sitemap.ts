import type { MetadataRoute } from "next";
import { getAllPosts, getPostModifiedDate } from "@/data/blogPosts";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Ngày nội dung của từng trang thay đổi gần nhất. Cập nhật khi sửa nội dung trang đó.
// Bài blog lấy ngày từ src/data/blogPosts.ts.
const PAGE_MODIFIED = {
  home: "2026-11-28",
  download: "2026-11-28",
  privacy: "2026-10-09",
  terms: "2026-10-09",
  disclaimer: "2026-10-09",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPostDate = posts.map(getPostModifiedDate).sort().at(-1);

  return [
    { url: absoluteUrl("/"), lastModified: PAGE_MODIFIED.home, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/download/"), lastModified: PAGE_MODIFIED.download, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/blog/"), lastModified: latestPostDate, changeFrequency: "weekly", priority: 0.8 },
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
