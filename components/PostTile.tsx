import Image from "next/image";
import Link from "next/link";
import { formatPostDate, type PostSummary } from "@/lib/blog";

/**
 * A compact post card for grids: a small cover beside the title on phones,
 * the cover on top with a two-line summary on larger screens.
 */
export default function PostTile({ post }: { post: PostSummary }) {
  return (
    <Link href={`/blog/${post.slug}`} className="post-tile glow-card">
      {post.cover ? (
        <div className="post-tile-cover">
          <Image src={post.cover} alt="" fill sizes="(max-width: 640px) 112px, (max-width: 1024px) 50vw, 360px" className="object-cover" />
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs text-muted">
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> · {post.readingMinutes} min
          {post.draft ? <span className="draft-badge">Draft</span> : null}
        </p>
        <h2 className="post-tile-title mt-1.5 font-semibold tracking-[-0.02em] text-foreground">{post.title}</h2>
        <p className="post-tile-summary mt-2 text-sm leading-6 text-muted">{post.summary}</p>
      </div>
    </Link>
  );
}
