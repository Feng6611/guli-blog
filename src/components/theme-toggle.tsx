"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const isDark = stored === "dark" || (stored !== "light" && prefersDark);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    setReady(true);
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-full border border-sg-border bg-sg-bg px-2 py-1 text-sg-muted transition-colors hover:text-sg-text"
      aria-label={dark ? "切换到浅色" : "切换到深色"}
      title={dark ? "浅色" : "深色"}
    >
      <span className="text-[13px] leading-none" aria-hidden>
        {ready ? (dark ? "☀" : "☽") : "☀"}
      </span>
      <span
        className="relative h-4 w-8 rounded-full bg-sg-border transition-colors dark:bg-sg-muted"
        aria-hidden
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-sg-bg shadow transition-transform ${
            dark ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
        />
      </span>
    </button>
  );
}
