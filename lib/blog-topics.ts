/** Broad topics for filtering the blog list. A post belongs to every topic that one of its tags maps to. */
export const BLOG_TOPICS = [
  { id: "react-native", label: "React Native", tags: ["react native", "expo", "expo router", "mobile"] },
  {
    id: "web",
    label: "Web & Next.js",
    tags: ["next.js", "react", "web", "web development", "web platform", "frontend", "css", "typescript", "javascript", "node.js"],
  },
  {
    id: "ai",
    label: "AI & Agents",
    tags: ["ai", "ai agents", "mcp", "openai", "on-device ai", "claude code", "grok build", "code review"],
  },
  { id: "seo", label: "SEO & AEO", tags: ["seo", "aeo", "ai search", "analytics", "core web vitals"] },
  { id: "security", label: "Security", tags: ["security", "privacy"] },
] as const;

export type BlogTopicId = (typeof BLOG_TOPICS)[number]["id"];

export function topicsForTags(tags: readonly string[]): BlogTopicId[] {
  const lower = new Set(tags.map((tag) => tag.toLowerCase()));
  return BLOG_TOPICS.filter((topic) => topic.tags.some((tag) => lower.has(tag))).map((topic) => topic.id);
}
