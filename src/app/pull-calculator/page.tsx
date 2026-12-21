import type { Metadata } from "next";
import Link from "next/link";
import { PullCalculatorClient } from "@/components/PullCalculatorClient";
import { PageHeaderClient } from "@/components/PageHeaderClient";

export const metadata: Metadata = {
  title: "How Many Oroberyl for 120 Pulls? Arknights: Endfield Pull Calculator",
  description:
    "120 pulls in Arknights: Endfield costs 60,000 Oroberyl (or 800 Origeometry) at 500 Oroberyl per pull. Compute exact 6★ featured odds with 0.8% base rate, soft pity at 65, 80-pull 50/50 carryover, and 120-pull spark.",
  alternates: { canonical: "/pull-calculator/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many Oroberyl for 120 pulls in Arknights: Endfield?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "120 pulls in Arknights: Endfield costs exactly 60,000 Oroberyl (500 Oroberyl per pull), which is equivalent to 800 Origeometry at the 1:75 conversion rate if you start at 0 pulls with no Permits.",
      },
    },
    {
      "@type": "Question",
      name: "How much Oroberyl does 80 pulls (hard pity) cost in Arknights: Endfield?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "80 pulls costs 40,000 Oroberyl (or 534 Origeometry). Soft pity begins on Pull 66 (after 32,500 Oroberyl spent on 65 pulls).",
      },
    },
    {
      "@type": "Question",
      name: "Does the 120-pull guarantee carry over to the next banner?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Your 0–80 regular 6-star pity counter carries over between Chartered banners, but the 120-pull featured operator spark resets when the banner ends.",
      },
    },
  ],
};

export default function PullCalculatorPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <PageHeaderClient
        eyebrow={{
          en: "Chartered Headhunting Probability Engine",
          zh: "特许寻访精确马尔可夫概率引擎",
          ja: "特別スカウト 厳密確率計算エンジン",
        }}
        title={{
          en: "Arknights: Endfield 120-Pull & Oroberyl Calculator",
          zh: "终末地 120 抽大保底 & 合成玉抽卡计算器",
          ja: "エンドフィールド 120連天井＆合成玉計算機",
        }}
        desc={{
          en: "Convert your Oroberyl (500/pull), Origeometry (1 = 75 Oroberyl), and Permits into exact Markov-chain odds for pulling the featured 6★ operator—and check how many pulls you are short of the 120-pull hard spark.",
          zh: "自动折算合成玉（500/抽）、衍质源石（1=75玉）与寻访凭证，精准计算拿下当期 UP 6★ 的真实概率以及距离 120 抽稳井的缺口。",
          ja: "合成玉・純正源石・スカウト券からピックアップ6★獲得確率と120連天井までの不足数を厳密に算出します。",
        }}
      />

      <PullCalculatorClient />

      <section className="rounded-xl border border-talos-border bg-talos-surface p-6 text-sm text-slate-300 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-white">
            How Many Oroberyl for 120 Pulls? (Quick Cost Table)
          </h2>
          <p className="text-xs leading-relaxed">
            In <strong>Arknights: Endfield</strong>, each Chartered Headhunting pull costs{" "}
            <strong>500 Oroberyl</strong> (and 1 Origeometry converts into 75 Oroberyl). Starting
            from zero, hitting the <strong>120-pull hard spark costs 60,000 Oroberyl</strong> (or{" "}
            <strong>800 Origeometry</strong>).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-talos-border text-talos-muted">
              <tr>
                <th className="py-2 pr-4">Milestone</th>
                <th className="py-2 pr-4">Pulls</th>
                <th className="py-2 pr-4">Oroberyl Needed</th>
                <th className="py-2">Origeometry Equiv. (1:75)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-talos-border/60">
              <tr>
                <td className="py-2 pr-4 font-semibold text-white">Single Pull</td>
                <td className="py-2 pr-4">1</td>
                <td className="py-2 pr-4">500</td>
                <td className="py-2">7 (525 Oroberyl)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-white">10-Pull Multi</td>
                <td className="py-2 pr-4">10</td>
                <td className="py-2 pr-4">5,000</td>
                <td className="py-2">67 (5,025 Oroberyl)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-white">Soft Pity Starts (Pull 66)</td>
                <td className="py-2 pr-4">65</td>
                <td className="py-2 pr-4">32,500</td>
                <td className="py-2">434 (32,550 Oroberyl)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-white">80-Pull 6★ Hard Pity (50/50)</td>
                <td className="py-2 pr-4">80</td>
                <td className="py-2 pr-4">40,000</td>
                <td className="py-2">534 (40,050 Oroberyl)</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-semibold text-talos-accent">120-Pull Featured Guarantee</td>
                <td className="py-2 pr-4 font-bold text-talos-accent">120</td>
                <td className="py-2 pr-4 font-bold text-talos-accent">60,000</td>
                <td className="py-2 font-bold text-talos-accent">800</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 rounded-xl border border-talos-border bg-talos-surface p-6 text-sm text-slate-300">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">Exact Chartered Banner Math</h2>
          <ul className="list-disc pl-4 space-y-1 text-xs leading-relaxed">
            <li>Base 6★ rate: <strong>0.8%</strong> (Pulls 1–65).</li>
            <li>Soft pity: <strong>+5.0% per pull</strong> starting on Pull 66, reaching 100% at Pull 80.</li>
            <li>Featured split: <strong>50/50</strong> on any 6★ drop; 80-pull pity carries over.</li>
            <li>Hard Spark: <strong>120 pulls</strong> guarantees the featured 6★ (does not carry over).</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h2 className="text-base font-bold text-white">Plan Your Full Kit</h2>
          <ul className="space-y-1.5 text-xs">
            <li>
              <Link href="/weapon-calculator/" className="text-talos-accent hover:underline">
                → Arsenal Exchange Weapon Banner Calculator (1,980 Tickets/Issue)
              </Link>
            </li>
            <li>
              <Link href="/sanity-timer/" className="text-talos-accent hover:underline">
                → Sanity Recovery Timer (7m 12s/pt, No Overflow)
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
