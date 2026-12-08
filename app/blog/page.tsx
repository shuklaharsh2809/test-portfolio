import { ArrowRight, BookOpen } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import BlogExplorer from "@/components/BlogExplorer";
import PostCard from "@/components/PostCard";
import PostTile from "@/components/PostTile";
import { getPosts } from "@/lib/blog";
import { BLOG_TOPICS, type BlogTopicId, topicsForTags } from "@/lib/blog-topics";
import { guidePath, guides } from "@/lib/guides";
import { sharedOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Blog — Harsh Shukla",
  description: "Notes on building and shipping React Native and web apps: architecture, performance, and lessons from production.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: {
    ...sharedOpenGraph,
    type: "website",
    url: "/blog",
    title: "Blog — Harsh Shukla",
    description: "Notes on building and shipping React Native and web apps: architecture, performance, and lessons from production.",
  },
};

export default async function BlogIndex() {
  const posts = await getPosts();
  const [latest, ...rest] = posts;
  const counts = Object.fromEntries(
    BLOG_TOPICS.map((topic) => [topic.id, rest.filter((post) => topicsForTags(post.tags).includes(topic.id)).length]),
  ) as Record<BlogTopicId, number>;

  return (
    <>
      <header className="mb-10 max-w-2xl">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">Blog</h1>
        <p className="mt-4 text-lg leading-8 text-muted">
          Notes on building and shipping apps: architecture, performance, and what I learn in production.
        </p>
      </header>

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {guides.map((guide) => (
          <Link key={guide.slug} href={guidePath(guide)} className="guide-link mt-0">
            <BookOpen className="size-5 shrink-0 text-accent" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm text-muted">Start here · Guide</span>
              <span className="block font-medium text-foreground">{guide.title}</span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-muted" aria-hidden="true" />
          </Link>
        ))}
      </div>

      {latest ? (
        <section aria-labelledby="latest-post" className="mb-12">
          <p id="latest-post" className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            Latest
          </p>
          <PostCard post={latest} headingLevel={2} preloadCover featured />
        </section>
      ) : (
        <div className="tile text-muted">No posts yet. The first one is on its way.</div>
      )}

      {rest.length ? (
        <section aria-labelledby="all-posts">
          <h2 id="all-posts" className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-foreground">
            All posts
          </h2>
          <BlogExplorer counts={counts} total={rest.length}>
            <ul className="blog-grid">
              {rest.map((post) => (
                <li key={post.slug} data-topics={topicsForTags(post.tags).join(" ")}>
                  <PostTile post={post} />
                </li>
              ))}
            </ul>
          </BlogExplorer>
        </section>
      ) : null}
    </>
  );
}
