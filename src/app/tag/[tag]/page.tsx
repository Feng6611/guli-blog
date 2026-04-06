import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllTagsSorted,
  getPostsByTag,
} from "@/lib/blog";
import { formatYearMonth } from "@/lib/format-date";

type Props = {
  params: Promise<{ tag: string }>;
};

export async function generateStaticParams() {
  return getAllTagsSorted().map((tag) => ({
    tag: encodeURIComponent(tag),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag: encoded } = await params;
  const tag = decodeURIComponent(encoded);
  return {
    title: `Topic: ${tag}`,
    description: `Articles tagged ${tag}`,
  };
}

export default async function TagPage({ params }: Props) {
  const { tag: encoded } = await params;
  const tag = decodeURIComponent(encoded);
  const posts = getPostsByTag(tag);
  if (posts.length === 0) notFound();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <main className="mx-auto w-full max-w-[680px] flex-1 px-6 pb-20 pt-4 md:pb-28">
        <p className="text-[15px] text-sg-muted">
          <Link
            href="/"
            className="text-sg-text underline decoration-sg-border underline-offset-4 hover:decoration-sg-text"
          >
            ← Home
          </Link>
        </p>
        <h1 className="mt-8 text-[15px] font-normal text-sg-muted">Topics</h1>
        <p className="mt-2 text-[28px] font-bold tracking-tight text-sg-text md:text-[32px]">
          {tag}
        </p>
        <ul className="mt-10 space-y-0">
          {posts.map((post) => (
            <li
              key={post.slug}
              className="flex flex-col gap-1 border-t border-sg-border py-3 first:border-t-0 first:pt-0 sm:flex-row sm:items-baseline sm:gap-8 sm:py-2.5"
            >
              <span className="shrink-0 text-[15px] tabular-nums text-sg-muted sm:w-[88px]">
                {formatYearMonth(post.date)}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="min-w-0 text-[15px] leading-snug text-sg-text underline decoration-sg-border underline-offset-[4px] transition-colors hover:decoration-sg-text sm:flex-1"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
