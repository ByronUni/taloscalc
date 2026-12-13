"use client";

import Link from "next/link";
import { TEXT, useLang, type Lang } from "@/lib/i18n";

const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "EN" },
  { id: "zh", label: "中文" },
  { id: "ja", label: "日本語" },
];

export function Navbar() {
  const { lang, setLang } = useLang();

  const navItems = [
    { href: "/sanity-timer/", label: TEXT.nav.sanity[lang] },
    { href: "/pull-calculator/", label: TEXT.nav.pull[lang] },
    { href: "/weapon-calculator/", label: TEXT.nav.weapon[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-talos-border bg-talos-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5 font-bold tracking-wide text-white">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-talos-accent text-xs font-black text-black">
            TC
          </span>
          <span className="text-base sm:text-lg">
            Talos<span className="text-talos-accent">Calc</span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <nav className="flex items-center gap-1 text-xs sm:text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-2.5 py-1.5 font-medium text-slate-300 transition hover:bg-talos-card hover:text-talos-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div
            className="flex items-center rounded-lg border border-talos-border bg-talos-surface p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLang(l.id)}
                className={`rounded-md px-2 py-1 transition ${
                  lang === l.id
                    ? "bg-talos-accent text-black font-bold"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
