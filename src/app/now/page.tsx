import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Now",
};

export default function NowPage() {
  return (
    <main className="mx-auto w-full max-w-[680px] flex-1 px-6 pb-20 pt-4 md:pb-28">
      <h1 className="text-[28px] font-bold tracking-tight text-sg-text md:text-[32px]">
        Now
      </h1>
      <p className="mt-6 text-[17px] leading-[1.6] text-sg-muted">
        记录你最近在做什么（Now 页面惯例）。
      </p>
    </main>
  );
}
