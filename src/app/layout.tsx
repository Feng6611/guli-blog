import type { Metadata } from "next";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Journal",
    template: "%s · Journal",
  },
  description: "Writing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col">
        <header className="mx-auto flex w-full max-w-[680px] items-center justify-between gap-6 px-6 pb-2 pt-10 md:pt-14">
          <Link
            href="/"
            className="text-[15px] font-normal tracking-tight text-sg-text underline-offset-4 hover:underline"
          >
            Journal
          </Link>
          <div className="flex items-center gap-6 text-[15px]">
            <Link
              href="/about"
              className="text-sg-muted transition-colors hover:text-sg-text"
            >
              About
            </Link>
            <Link
              href="/now"
              className="text-sg-muted transition-colors hover:text-sg-text"
            >
              Now
            </Link>
            <ThemeToggle />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
