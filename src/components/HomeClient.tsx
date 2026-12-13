"use client";

import Link from "next/link";
import { TEXT, useLang } from "@/lib/i18n";

export function HomeClient() {
  const { lang } = useLang();
  const t = TEXT.home;

  return (
    <div className="space-y-12">
      <section className="rounded-2xl border border-talos-border bg-gradient-to-br from-talos-card via-talos-surface to-talos-bg p-7 sm:p-10">
        <p className="inline-block rounded border border-talos-accent/40 bg-talos-accent/10 px-2.5 py-1 text-xs font-bold tracking-wider text-talos-accent">
          {t.eyebrow[lang]}
        </p>
        <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
          {t.h1[lang]}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {t.lead[lang]}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/sanity-timer/"
            className="rounded-lg bg-talos-accent px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-110"
          >
            {t.ctaSanity[lang]}
          </Link>
          <Link
            href="/pull-calculator/"
            className="rounded-lg border border-talos-border bg-talos-card px-5 py-2.5 text-sm font-semibold text-white transition hover:border-talos-accent"
          >
            {t.ctaPull[lang]}
          </Link>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {t.cards.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex flex-col justify-between rounded-xl border border-talos-border bg-talos-card p-6 transition hover:border-talos-accent/70 hover:-translate-y-0.5"
          >
            <div>
              <span className="text-[11px] font-bold tracking-wider text-talos-cyan">
                {tool.badge[lang]}
              </span>
              <h2 className="mt-2 text-lg font-bold text-white group-hover:text-talos-accent">
                {tool.title[lang]}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{tool.desc[lang]}</p>
            </div>
            <p className="mt-5 text-xs font-bold text-talos-accent">{tool.cta[lang]}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-xl border border-talos-border bg-talos-surface p-6">
        <h2 className="text-lg font-bold text-white">{t.refTitle[lang]}</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-talos-border text-talos-muted">
              <tr>
                <th className="py-2 pr-4">{t.refCols.system[lang]}</th>
                <th className="py-2 pr-4">{t.refCols.rate[lang]}</th>
                <th className="py-2">{t.refCols.rule[lang]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-talos-border/60">
              {t.refRows.map((row) => (
                <tr key={row.sys.en}>
                  <td className="py-2.5 pr-4 font-semibold text-white">{row.sys[lang]}</td>
                  <td className="py-2.5 pr-4">{row.rate[lang]}</td>
                  <td className="py-2.5">{row.rule[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
