import type { Metadata } from "next";
import Link from "next/link";
import { WeaponCalculatorClient } from "@/components/WeaponCalculatorClient";
import { PageHeaderClient } from "@/components/PageHeaderClient";

export const metadata: Metadata = {
  title: "Arknights: Endfield Weapon Banner & Arsenal Ticket Calculator",
  description:
    "Calculate your Arknights: Endfield Arsenal Exchange weapon banner odds. Track 1,980 Arsenal Tickets per Issue, 4-Issue 6-star pity, and 8-Issue featured PU weapon guarantee.",
  alternates: { canonical: "/weapon-calculator/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many Arsenal Tickets guarantee a featured 6-star weapon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each Arsenal Issue (10 weapon drops) costs 1,980 Arsenal Tickets. A 6-star weapon is guaranteed within 4 Issues (7,920 tickets), and the featured PU weapon is guaranteed at 8 Issues (15,840 tickets).",
      },
    },
  ],
};

export default function WeaponCalculatorPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHeaderClient
        eyebrow={{
          en: "Arsenal Exchange Weapon Planner",
          zh: "武库申领专武预算规划器",
          ja: "武庫交換 武器ガチャ計算ツール",
        }}
        title={{
          en: "Arknights: Endfield Weapon Banner & Arsenal Ticket Calculator",
          zh: "终末地武器池 & 武库配额计算器",
          ja: "エンドフィールド 武器ガチャ＆武庫配給計算機",
        }}
        desc={{
          en: "Budget your Arsenal Tickets before pulling on the Arsenal Exchange. Each Issue costs 1,980 tickets for 10 weapon drops, with a 6★ guarantee at 4 Issues and featured weapon guarantee at 8 Issues.",
          zh: "下武器池前先算清楚武库配额缺口：每次申领（十连武器）消耗 1,980 配额，4 次必出 6★，8 次必得当期 UP 专武。",
          ja: "武庫交換（1回1,980配給/10連）で4回6★確定・8回PU確定までの必要配給数を計算します。",
        }}
      />

      <WeaponCalculatorClient />

      <section className="rounded-xl border border-talos-border bg-talos-surface p-6 text-xs text-slate-300 space-y-2">
        <h2 className="text-base font-bold text-white">Continue Planning</h2>
        <div className="flex flex-wrap gap-4 pt-1">
          <Link href="/pull-calculator/" className="text-talos-accent hover:underline">
            → 120-Pull Operator & Oroberyl Calculator
          </Link>
          <Link href="/sanity-timer/" className="text-talos-accent hover:underline">
            → Sanity Timer & Cap Recovery
          </Link>
        </div>
      </section>
    </div>
  );
}
