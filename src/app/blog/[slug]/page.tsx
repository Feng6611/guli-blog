import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogMarkdown } from "@/components/blog-markdown";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { formatLongDateEn } from "@/lib/format-date";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "未找到文章" };
  return {
    title: post.meta.title,
    description: post.meta.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { meta, content } = post;
  const dateStr = formatLongDateEn(meta.date);
  const minutes = meta.readingMinutes;
  const readLabel =
    minutes === 1 ? "1 minute read" : `${minutes} minutes read`;

  return (
    <article className="mx-auto w-full max-w-[680px] px-6 pb-24 pt-2 md:pb-32">
      <nav>
        <Link
          href="/"
          className="text-[15px] text-sg-muted underline decoration-sg-border underline-offset-[4px] transition-colors hover:text-sg-text hover:decoration-sg-text"
        >
          ← Home
        </Link>
      </nav>

      <header className="mt-10">
        <h1 className="text-[28px] font-bold leading-[1.15] tracking-tight text-sg-text md:text-[34px]">
          {meta.title}
        </h1>
        <p className="mt-3 text-[15px] text-sg-muted">
          {dateStr} · {readLabel}
        </p>
      </header>

      <div className="mt-12">
        <BlogMarkdown content={content} />
      </div>
    </article>
  );
}
