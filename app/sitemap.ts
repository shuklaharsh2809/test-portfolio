import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/data";
import { caseStudies } from "@/lib/case-studies";
import { guidePath, guides } from "@/lib/guides";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPosts()).filter((post) => !post.draft);
  // A post's real content date: its last revision if it has one, otherwise its publish date.
  const modified = new Map(posts.map((post) => [post.slug, post.updatedAt || post.publishedAt]));
  const latest = (dates: (string | undefined)[]) =>
    dates.filter((date): date is string => Boolean(date)).sort().at(-1);
  const newestPost = latest([...modified.values()]);

  return [
    { url: SITE_URL, lastModified: newestPost, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: newestPost, changeFrequency: "weekly", priority: 0.8 },
    ...guides.map((guide) => ({
      url: `${SITE_URL}${guidePath(guide)}`,
      lastModified: latest(guide.sections.flatMap((section) => section.slugs.map((slug) => modified.get(slug)))),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/work/${study.slug}`,
      lastModified: study.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: modified.get(post.slug),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
