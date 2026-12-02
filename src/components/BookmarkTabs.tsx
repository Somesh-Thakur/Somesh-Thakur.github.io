"use client";

import { useEffect, useRef, useState } from "react";
import { unlock } from "@/lib/achievements";

type Tab = { id: string; label: string };

/**
 * Paper bookmark tabs sticking out of the right edge; the current page's tab sticks out further.
 * On phones (where the tabs don't fit) the same list opens from a small "Jump to" button.
 */
export function BookmarkTabs({ tabs, extra = [] }: { tabs: Tab[]; extra?: { label: string; href: string }[] }) {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = new Set<string>();
    const all = ["hello", ...tabs.map((t) => t.id)];
    const els = all.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(e.target.id);
          seen.add(e.target.id);
          if (els.every((el) => seen.has(el.id))) unlock("every-page");
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [tabs]);

  // close the phone menu on Escape or a tap outside it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <>
      <nav className="tabs" aria-label="Sketchbook pages">
        <ul>
          {tabs.map((t, i) => (
            <li key={t.id} style={{ ["--i" as string]: i }}>
              <a href={`#${t.id}`} aria-current={active === t.id ? "true" : undefined}>
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="jump" ref={menuRef}>
        <button
          type="button"
          className="jump-btn"
          aria-expanded={open}
          aria-controls="jump-list"
          onClick={() => setOpen((v) => !v)}
        >
          Jump to
        </button>
        {open && (
          <ul className="jump-list" id="jump-list">
            {tabs.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} aria-current={active === t.id ? "true" : undefined} onClick={() => setOpen(false)}>
                  {t.label}
                </a>
              </li>
            ))}
            {extra.map((x) => (
              <li key={x.href}>
                <a href={x.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
