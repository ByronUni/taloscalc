"use client";

import { useLang, type Lang } from "@/lib/i18n";

interface LocalizedText {
  en: string;
  zh: string;
  ja: string;
}

export function PageHeaderClient({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
}) {
  const { lang } = useLang();
  const l: Lang = lang;

  return (
    <header className="space-y-2">
      <p className="text-xs font-bold uppercase tracking-wider text-talos-accent">
        {eyebrow[l]}
      </p>
      <h1 className="text-2xl font-black text-white sm:text-3xl">{title[l]}</h1>
      <p className="max-w-3xl text-sm text-slate-300">{desc[l]}</p>
    </header>
  );
}
