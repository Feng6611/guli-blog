import type { ReactNode } from "react";
import Link from "next/link";
import {
  getAllPosts,
  getAllTagsSorted,
  type PostMeta,
} from "@/lib/blog";
import { formatYearMonth } from "@/lib/format-date";

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[15px] font-normal text-sg-muted">{children}</h2>
  );
}

function Divider() {
  return <hr className="my-10 border-0 border-t border-sg-border md:my-12" />;
}

function TopicsBlock({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <section aria-labelledby="topics-heading">
      <SectionLabel>
        <span id="topics-heading">Topics</span>
      </SectionLabel>
      <p className="mt-4 text-[15px] leading-[1.8] text-sg-text">
        {tags.map((tag, i) => (
          <span key={tag}>
            {i > 0 ? ", " : null}
            <Link
              href={`/tag/${encodeURIComponent(tag)}`}
              className="text-sg-text underline decoration-sg-border underline-offset-[4px] transition-colors hover:decoration-sg-text"
            >
              {tag}
            </Link>
          </span>
        ))}
      </p>
    </section>
  );
}

function WritingList({ posts }: { posts: PostMeta[] }) {
  return (
    <section aria-labelledby="writing-heading">
      <SectionLabel>
        <span id="writing-heading">Writing</span>
      </SectionLabel>
      <ul className="mt-6 space-y-0">
        {posts.map((post) => {
          const ym = formatYearMonth(post.date);
          return (
            <li
              key={post.slug}
              className="flex flex-col gap-1 border-t border-sg-border py-3 first:border-t-0 first:pt-0 sm:flex-row sm:items-baseline sm:gap-8 sm:py-2.5"
            >
              <span className="shrink-0 text-[15px] tabular-nums text-sg-muted sm:w-[88px]">
                {ym}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="min-w-0 text-[15px] leading-snug text-sg-text underline decoration-sg-border underline-offset-[4px] transition-colors hover:decoration-sg-text sm:flex-1"
              >
                {post.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function Home() {
  const posts = getAllPosts();
  const tags = getAllTagsSorted();

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <main className="mx-auto w-full max-w-[680px] flex-1 px-6 pb-20 pt-4 md:pb-28">
        {posts.length === 0 ? (
          <p className="text-[17px] text-sg-muted">
            暂无文章。在仓库根目录{" "}
            <code className="font-mono text-[15px] text-sg-text">blog/</code>{" "}
            中添加 Markdown。
          </p>
        ) : (
          <>
            <TopicsBlock tags={tags} />
            {tags.length > 0 ? <Divider /> : null}
            <WritingList posts={posts} />
          </>
        )}
      </main>
    </div>
  );
}
