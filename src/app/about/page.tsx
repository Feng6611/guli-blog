import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-[680px] flex-1 px-6 pb-20 pt-4 md:pb-28">
      <h1 className="text-[28px] font-bold tracking-tight text-sg-text md:text-[32px]">
        About
      </h1>
      <p className="mt-6 text-[17px] leading-[1.6] text-sg-muted">
        在这里写一段个人介绍。本站结构参考{" "}
        <a
          href="https://stephango.com/"
          className="text-sg-text underline decoration-sg-border underline-offset-[4px] hover:decoration-sg-text"
        >
          stephango.com
        </a>
        的版式。
      </p>
    </main>
  );
}
