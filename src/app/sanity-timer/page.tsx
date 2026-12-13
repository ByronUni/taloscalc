import type { Metadata } from "next";
import Link from "next/link";
import { SanityTimerClient } from "@/components/SanityTimerClient";
import { PageHeaderClient } from "@/components/PageHeaderClient";

export const metadata: Metadata = {
  title: "Arknights: Endfield Sanity Timer & Full Recovery Calculator",
  description:
    "Live Arknights: Endfield Sanity timer and cap calculator (1 Sanity per 7m 12s, 200/day). Find the exact local time your Sanity hits Authority Level cap (125–360) so you never waste regen.",
  alternates: { canonical: "/sanity-timer/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How fast does Sanity regenerate in Arknights: Endfield?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sanity regenerates at 1 point every 7 minutes and 12 seconds (432 seconds), which equals exactly 200 Sanity per 24 hours.",
      },
    },
    {
      "@type": "Question",
      name: "Does Arknights: Endfield have Sanity overflow storage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Passive Sanity regeneration stops completely once you reach your current Authority Level cap (ranging from 125 up to 360 at Authority Level 60).",
      },
    },
    {
      "@type": "Question",
      name: "Should I spend Origeometry to refill Sanity?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most F2P and low-spend players avoid spending Origeometry on Sanity because 1 Origeometry converts into 75 Oroberyl toward Chartered Headhunting pulls.",
      },
    },
  ],
};

export default function SanityTimerPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHeaderClient
        eyebrow={{
          en: "Arknights: Endfield Stamina Tool",
          zh: "《明日方舟：终末地》理智防爆体工具",
          ja: "アークナイツ：エンドフィールド 理性ツール",
        }}
        title={{
          en: "Arknights: Endfield Sanity Timer & Cap Calculator",
          zh: "终末地理智恢复倒计时 & 上限计算器",
          ja: "エンドフィールド 理性回復タイマー＆上限計算",
        }}
        desc={{
          en: "Enter your current Sanity and Authority Level cap to see a live countdown and the exact local clock time when your Sanity fills up. Runs 100% locally in your browser.",
          zh: "输入当前理智与权限上限，实时跳秒计算距离满体时间与精确本地回满钟点，100% 纯浏览器本地运行。",
          ja: "現在の理性と上限を入力するだけで、全回復までのカウントダウンと到達時刻をリアルタイム表示します。",
        }}
      />

      <SanityTimerClient />

      <section className="grid gap-6 md:grid-cols-2 rounded-xl border border-talos-border bg-talos-surface p-6 text-sm text-slate-300">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">How Endfield Sanity Recovery Works</h2>
          <p className="text-xs leading-relaxed">
            Every 1 point of Sanity recovers in <strong>7 minutes and 12 seconds</strong> (8.33
            Sanity per hour, or <strong>200 Sanity per 24 hours</strong>). Because Endfield does not
            bank passive overflow once capped, planning your login window around sleep or work
            prevents lost farming runs.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">Related Endfield Calculators</h2>
          <ul className="space-y-1.5 text-xs">
            <li>
              <Link href="/pull-calculator/" className="text-talos-accent hover:underline">
                → 120-Pull & Oroberyl Headhunting Calculator
              </Link>
            </li>
            <li>
              <Link href="/weapon-calculator/" className="text-talos-accent hover:underline">
                → Arsenal Exchange Weapon Banner Calculator
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
