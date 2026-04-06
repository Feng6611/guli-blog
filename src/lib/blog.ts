import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { estimateReadingMinutes } from "@/lib/reading-time";

const BLOG_DIR = path.join(process.cwd(), "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags: string[];
  readingMinutes: number;
};

function normalizeTags(data: unknown): string[] {
  if (Array.isArray(data)) {
    return data
      .map((t) => String(t).trim().toLowerCase())
      .filter(Boolean);
  }
  if (typeof data === "string") {
    return data
      .split(/[,，]/)
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }
  return [];
}

function parseMeta(
  slug: string,
  data: Record<string, unknown>,
  body: string
): PostMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    description:
      data.description != null ? String(data.description) : undefined,
    tags: normalizeTags(data.tags),
    readingMinutes: estimateReadingMinutes(body),
  };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
    const { data, content } = matter(raw);
    return parseMeta(slug, data as Record<string, unknown>, content);
  });
  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getAllTagsSorted(): string[] {
  const posts = getAllPosts();
  const set = new Set<string>();
  for (const p of posts) {
    for (const t of p.tags) set.add(t);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function getPostsByTag(tag: string): PostMeta[] {
  const needle = tag.toLowerCase();
  return getAllPosts().filter((p) =>
    p.tags.some((t) => t.toLowerCase() === needle)
  );
}

export function getPostBySlug(
  slug: string
): { meta: PostMeta; content: string } | null {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    meta: parseMeta(slug, data as Record<string, unknown>, content),
    content,
  };
}
