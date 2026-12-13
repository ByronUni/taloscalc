"use client";

import { useMemo, useState } from "react";
import {
  FEATURED_SPARK_CAP,
  HARD_PITY_6STAR,
  ORIGEOMETRY_TO_OROBERYL,
  OROBERYL_PER_PULL,
  SOFT_PITY_START,
  calculateFeaturedProbability,
} from "@/lib/endfield-math";
import { useLang } from "@/lib/i18n";

export function PullCalculatorClient() {
  const { lang } = useLang();
  const [oroberyl, setOroberyl] = useState<number>(25000);
  const [origeometry, setOrigeometry] = useState<number>(40);
  const [permits, setPermits] = useState<number>(15);
  const [currentPity, setCurrentPity] = useState<number>(12);
  const [bannerPullsDone, setBannerPullsDone] = useState<number>(0);
  const [dailyOroberyl, setDailyOroberyl] = useState<number>(500);
  const [daysUntilEnd, setDaysUntilEnd] = useState<number>(14);
  const [includeUrgent30, setIncludeUrgent30] = useState<boolean>(true);

  const result = useMemo(() => {
    const futureOroberyl = Math.max(0, dailyOroberyl) * Math.max(0, daysUntilEnd);
    const totalOroberyl =
      Math.max(0, oroberyl) +
      Math.max(0, origeometry) * ORIGEOMETRY_TO_OROBERYL +
      futureOroberyl;
    const pullsFromCurrency = Math.floor(totalOroberyl / OROBERYL_PER_PULL);
    const totalPulls = pullsFromCurrency + Math.max(0, permits);

    const odds = calculateFeaturedProbability(totalPulls, currentPity, bannerPullsDone, includeUrgent30);
    const shortfallToSpark = Math.max(0, odds.pullsToHardSpark - totalPulls);
    const oroberylShortfall = shortfallToSpark * OROBERYL_PER_PULL;
    const isSparkSafe = totalPulls >= odds.pullsToHardSpark;

    return {
      totalOroberyl,
      pullsFromCurrency,
      totalPulls,
      shortfallToSpark,
      oroberylShortfall,
      isSparkSafe,
      ...odds,
    };
  }, [bannerPullsDone, currentPity, dailyOroberyl, daysUntilEnd, includeUrgent30, origeometry, oroberyl, permits]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 rounded-xl border border-talos-border bg-talos-card p-5 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-talos-accent">
            {lang === "zh" ? "输入当前库存与垫抽数" : lang === "ja" ? "所持石・天井カウント入力" : "Your Savings & Pity"}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "合成玉 (500/抽)" : lang === "ja" ? "合成玉 (500/回)" : "Oroberyl (500/pull)"}
              </label>
              <input
                type="number"
                min={0}
                value={oroberyl}
                onChange={(e) => setOroberyl(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "衍质源石 (1=75玉)" : lang === "ja" ? "純正源石 (1=75)" : "Origeometry (1=75)"}
              </label>
              <input
                type="number"
                min={0}
                value={origeometry}
                onChange={(e) => setOrigeometry(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "寻访凭证（单抽券）" : lang === "ja" ? "スカウト券" : "Headhunt Permits"}
              </label>
              <input
                type="number"
                min={0}
                value={permits}
                onChange={(e) => setPermits(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "6★ 垫抽数 (0–79，继承)" : lang === "ja" ? "6★天井(0-79・引継)" : "6★ Pity (0–79, carries)"}
              </label>
              <input
                type="number"
                min={0}
                max={HARD_PITY_6STAR - 1}
                value={currentPity}
                onChange={(e) =>
                  setCurrentPity(Math.max(0, Math.min(HARD_PITY_6STAR - 1, Number(e.target.value) || 0)))
                }
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="flex justify-between text-xs text-slate-300">
              <span>
                {lang === "zh"
                  ? "本池已抽次数 (0–119)"
                  : lang === "ja"
                  ? "このガチャの累計回数 (0-119)"
                  : "Pulls Done on THIS Banner (0–119)"}
              </span>
              <span className="text-amber-300">
                {lang === "zh" ? "下池清零" : lang === "ja" ? "次バナーでリセット" : "Resets next banner"}
              </span>
            </label>
            <input
              type="number"
              min={0}
              max={FEATURED_SPARK_CAP - 1}
              value={bannerPullsDone}
              onChange={(e) =>
                setBannerPullsDone(
                  Math.max(0, Math.min(FEATURED_SPARK_CAP - 1, Number(e.target.value) || 0))
                )
              }
              className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-talos-border/70 pt-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "预计日均合成玉" : lang === "ja" ? "1日あたり合成玉" : "Est. Daily Oroberyl"}
              </label>
              <input
                type="number"
                min={0}
                value={dailyOroberyl}
                onChange={(e) => setDailyOroberyl(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-semibold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "距卡池结束天数" : lang === "ja" ? "終了までの日数" : "Days Until Banner Ends"}
              </label>
              <input
                type="number"
                min={0}
                value={daysUntilEnd}
                onChange={(e) => setDaysUntilEnd(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-semibold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
          </div>

          <label className="flex items-start gap-2 pt-1 text-xs text-slate-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeUrgent30}
              onChange={(e) => setIncludeUrgent30(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-amber-400"
            />
            <span>
              {lang === "zh"
                ? "计入 30 抽「加急招募」赠送 10 连（按基础 0.8% 概率、不计入 80/120 保底）"
                : lang === "ja"
                ? "30連特典「緊急募集」無料10連を含む（基礎0.8%・天井非加算）"
                : "Include 30-pull Urgent Recruitment bonus (+10 free pulls at base 0.8%, no pity)"}
            </span>
          </label>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-talos-border bg-talos-card p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-talos-muted">
                {lang === "zh"
                  ? "拿下当期 UP 6★ 干员综合概率"
                  : lang === "ja"
                  ? "ピックアップ 6★ 獲得確率"
                  : "Chance to Get Featured 6★ Operator"}
              </p>
              <p className="mt-1 text-5xl font-black tracking-tight text-talos-accent">
                {(result.probFeatured * 100).toFixed(2)}%
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {lang === "zh" ? (
                  <>
                    总预算：<strong className="text-white">{result.totalPulls} 抽</strong>（折合{" "}
                    {result.totalOroberyl.toLocaleString()} 合成玉 + {permits} 凭证）
                  </>
                ) : lang === "ja" ? (
                  <>
                    合計予算：<strong className="text-white">{result.totalPulls} 連</strong>（合成玉換算{" "}
                    {result.totalOroberyl.toLocaleString()} + 券 {permits}）
                  </>
                ) : (
                  <>
                    Total budget: <strong className="text-white">{result.totalPulls} pulls</strong> (
                    {result.totalOroberyl.toLocaleString()} Oroberyl eq. + {permits} permits)
                  </>
                )}
              </p>
            </div>
            <span
              className={`rounded-lg px-3 py-1.5 text-xs font-bold border ${
                result.isSparkSafe
                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                  : "bg-amber-500/15 text-amber-200 border-amber-500/40"
              }`}
            >
              {result.isSparkSafe
                ? lang === "zh"
                  ? "稳吃 120 抽大保底（必得）"
                  : lang === "ja"
                  ? "120連天井 確定圏内"
                  : "120-PULL SPARK GUARANTEED"
                : lang === "zh"
                ? `距 120 抽稳井还差 ${result.shortfallToSpark} 抽`
                : lang === "ja"
                ? `120連天井まであと ${result.shortfallToSpark} 連`
                : `Need ${result.shortfallToSpark} more pulls for 120 Spark`}
            </span>
          </div>

          <div className="h-3 w-full overflow-hidden rounded-full bg-talos-surface">
            <div
              className="h-full bg-talos-accent transition-all duration-300"
              style={{ width: `${Math.min(100, result.probFeatured * 100)}%` }}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-talos-border bg-talos-surface p-3.5">
              <p className="text-talos-muted">
                {lang === "zh" ? "出任意 6★ 概率" : lang === "ja" ? "任意 6★ 獲得確率" : "Any 6★ Chance"}
              </p>
              <p className="mt-1 text-xl font-bold text-talos-cyan">
                {(result.probAny6Star * 100).toFixed(2)}%
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                {lang === "zh"
                  ? `第 ${SOFT_PITY_START + 1} 抽起每抽 +5%`
                  : lang === "ja"
                  ? `${SOFT_PITY_START + 1}連目から +5%/回`
                  : `Soft pity at ${SOFT_PITY_START + 1} (+5%/pull)`}
              </p>
            </div>

            <div className="rounded-lg border border-talos-border bg-talos-surface p-3.5">
              <p className="text-talos-muted">
                {lang === "zh" ? "UP 期望抽数" : lang === "ja" ? "PU 期待回数" : "Avg. Pulls to Featured"}
              </p>
              <p className="mt-1 text-xl font-bold text-white">
                {result.expectedFeaturedPulls.toFixed(1)}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                {lang === "zh" ? "从当前垫抽算起" : lang === "ja" ? "現在カウント基準" : "From your current pity"}
              </p>
            </div>

            <div className="rounded-lg border border-talos-border bg-talos-surface p-3.5">
              <p className="text-talos-muted">
                {lang === "zh" ? "120 井合成玉缺口" : lang === "ja" ? "120連までの不足玉" : "Oroberyl Needed for 120"}
              </p>
              <p className="mt-1 text-xl font-bold text-white">
                {result.oroberylShortfall.toLocaleString()}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                {result.isSparkSafe
                  ? lang === "zh"
                    ? "已完全够井"
                    : lang === "ja"
                    ? "確保済み"
                    : "Fully covered"
                  : lang === "zh"
                  ? `还差 ${result.shortfallToSpark} 抽`
                  : lang === "ja"
                  ? `残り ${result.shortfallToSpark} 連`
                  : `${result.shortfallToSpark} pulls short`}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-talos-border bg-talos-bg/70 p-3.5 text-xs text-slate-300 leading-relaxed">
            {lang === "zh" ? (
              <>
                <strong className="text-white">重要避坑提示：</strong>你的 0–80 抽常规 6★ 保底{" "}
                <span className="text-emerald-300">跨池继承</span>，但{" "}
                <strong>120 抽当期 UP 大保底不继承</strong>，换池即清零！没攒够 120 抽前下池务必谨慎。
              </>
            ) : lang === "ja" ? (
              <>
                <strong className="text-white">重要ルール：</strong>80連の6★天井は{" "}
                <span className="text-emerald-300">次バナーへ引継ぎ</span>されますが、
                <strong>120連のピックアップ確定は引き継がれません</strong>。
              </>
            ) : (
              <>
                <strong className="text-white">Rule Reminder:</strong> Your 0–80 6★ pity counter{" "}
                <span className="text-emerald-300">carries over</span> to future Chartered banners, while
                the <strong>120-pull featured spark does NOT carry over</strong>. Avoid pulling unless you
                are comfortable stopping at a 50/50 or reaching 120 pulls in one banner.
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
