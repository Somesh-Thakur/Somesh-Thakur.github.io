"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const KEY = "sketchbook-theme";
export const THEME_EVENT = "sketchbook:theme";

function apply(t: Theme) {
  document.documentElement.dataset.theme = t;
  dispatchEvent(new CustomEvent(THEME_EVENT, { detail: t }));
}

/**
 * Day / night switch. The boot script in layout.tsx already picked the theme before the
 * first paint (saved choice, else the system setting); this button flips it and remembers.
 * Until someone chooses, the page keeps following the system setting.
 */
export function ThemeToggle({ solo = false }: { solo?: boolean }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {}
      if (saved) return;
      const t: Theme = e.matches ? "dark" : "light";
      apply(t);
      setTheme(t);
    };
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);

  const flip = () => {
    const t: Theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, t);
    } catch {}
    apply(t);
    setTheme(t);
  };

  const dark = theme === "dark";
  return (
    <button
      type="button"
      className={`fab fab-theme${solo ? " solo" : ""}`}
      aria-pressed={dark}
      onClick={flip}
      title={dark ? "Switch to day" : "Switch to night"}
    >
      <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
        {dark ? (
          <path
            d="M20 5 A11 11 0 1 0 27 21 A9 9 0 1 1 20 5 Z"
            fill="#d4a537" stroke="#1f1b17" strokeWidth="1.8" strokeLinejoin="round"
          />
        ) : (
          <g stroke="#1f1b17" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="16" cy="16" r="6.2" fill="#d4a537" />
            <path d="M16 3.5v3.2M16 25.3v3.2M3.5 16h3.2M25.3 16h3.2M7.2 7.2l2.2 2.2M22.6 22.6l2.2 2.2M7.2 24.8l2.2-2.2M22.6 9.4l2.2-2.2" />
          </g>
        )}
      </svg>
      <span>{dark ? "Night" : "Day"}</span>
    </button>
  );
}
