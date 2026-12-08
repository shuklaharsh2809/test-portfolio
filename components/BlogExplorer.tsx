"use client";

import { useSyncExternalStore } from "react";
import { BLOG_TOPICS, type BlogTopicId } from "@/lib/blog-topics";

type Topic = BlogTopicId | "all";

const CHANGE_EVENT = "blog-topic-change";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function topicFromUrl(): Topic {
  const value = new URLSearchParams(window.location.search).get("topic");
  return BLOG_TOPICS.find((item) => item.id === value)?.id ?? "all";
}

/**
 * Topic filter for the blog grid. Every post is rendered on the server (so all of them are in the HTML
 * for search engines); this only hides the ones outside the chosen topic. The choice is kept in `?topic=`
 * so a filtered view can be shared.
 */
export default function BlogExplorer({
  counts,
  total,
  children,
}: {
  counts: Record<BlogTopicId, number>;
  total: number;
  children: React.ReactNode;
}) {
  // The URL is the source of truth; the server render (and first paint) shows every post.
  const topic = useSyncExternalStore(subscribe, topicFromUrl, () => "all" as Topic);

  function choose(next: Topic) {
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("topic");
    else url.searchParams.set("topic", next);
    window.history.replaceState(null, "", url);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  const options: { id: Topic; label: string; count: number }[] = [
    { id: "all", label: "All", count: total },
    ...BLOG_TOPICS.map((item) => ({ id: item.id, label: item.label, count: counts[item.id] })),
  ];

  return (
    <div data-topic={topic} className="blog-explorer">
      <div className="topic-filter" role="group" aria-label="Filter posts by topic">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="topic-chip"
            aria-pressed={topic === option.id}
            onClick={() => choose(option.id)}
          >
            {option.label}
            <span className="topic-chip-count">{option.count}</span>
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
