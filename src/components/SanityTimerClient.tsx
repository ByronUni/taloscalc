"use client";

import { useEffect, useMemo, useState } from "react";
import {
  SANITY_MAX_CAP,
  SANITY_MIN_CAP,
  SANITY_PER_DAY,
  SANITY_REGEN_SECONDS,
  formatDuration,
} from "@/lib/endfield-math";
import { useLang } from "@/lib/i18n";

export function SanityTimerClient() {
  const { lang, locale } = useLang();
  const [currentSanity, setCurrentSanity] = useState<number>(60);
  const [maxCap, setMaxCap] = useState<number>(240);
  const [targetSanity, setTargetSanity] = useState<number>(180);
  const [nextPointMinutes, setNextPointMinutes] = useState<number>(7);
  const [nextPointSeconds, setNextPointSeconds] = useState<number>(12);
  const [anchorMs, setAnchorMs] = useState<number>(() => Date.now());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const syncAnchor = () => setAnchorMs(Date.now());

  const capPresets = [
    { label: lang === "zh" ? "前期 (125)" : lang === "ja" ? "序盤 (125)" : "Early (125)", cap: 125 },
    { label: lang === "zh" ? "中期 (200)" : lang === "ja" ? "中盤 (200)" : "Mid (200)", cap: 200 },
    { label: lang === "zh" ? "高阶 (280)" : lang === "ja" ? "後半 (280)" : "High (280)", cap: 280 },
    { label: lang === "zh" ? "满级60 (360)" : lang === "ja" ? "最大Lv60 (360)" : "Max Lv.60 (360)", cap: 360 },
  ];

  const stats = useMemo(() => {
    const elapsedSec = Math.max(0, Math.floor((nowMs - anchorMs) / 1000));
    const initialNextSec = Math.max(
      1,
      Math.min(SANITY_REGEN_SECONDS, nextPointMinutes * 60 + nextPointSeconds)
    );

    let liveSanity = currentSanity;
    let secToNext = initialNextSec;

    if (currentSanity < maxCap) {
      if (elapsedSec < initialNextSec) {
        secToNext = initialNextSec - elapsedSec;
      } else {
        const afterFirst = elapsedSec - initialNextSec;
        const gained = 1 + Math.floor(afterFirst / SANITY_REGEN_SECONDS);
        liveSanity = Math.min(maxCap, currentSanity + gained);
        secToNext =
          liveSanity >= maxCap
            ? 0
            : SANITY_REGEN_SECONDS - (afterFirst % SANITY_REGEN_SECONDS);
      }
    } else {
      secToNext = 0;
    }

    const missingToFull = Math.max(0, maxCap - liveSanity);
    const secToFull =
      missingToFull === 0
        ? 0
        : secToNext + Math.max(0, missingToFull - 1) * SANITY_REGEN_SECONDS;

    const clampedTarget = Math.min(maxCap, Math.max(0, targetSanity));
    const missingToTarget = Math.max(0, clampedTarget - liveSanity);
    const secToTarget =
      missingToTarget === 0
        ? 0
        : secToNext + Math.max(0, missingToTarget - 1) * SANITY_REGEN_SECONDS;

    const fullDate = new Date(nowMs + secToFull * 1000);
    const targetDate = new Date(nowMs + secToTarget * 1000);
    const pct = maxCap > 0 ? Math.min(100, Math.round((liveSanity / maxCap) * 100)) : 0;

    return {
      liveSanity,
      secToNext,
      secToFull,
      secToTarget,
      fullDate,
      targetDate,
      pct,
      isFull: liveSanity >= maxCap,
    };
  }, [anchorMs, currentSanity, maxCap, nextPointMinutes, nextPointSeconds, nowMs, targetSanity]);

  const formatLocalClock = (d: Date) =>
    d.toLocaleString(locale, {
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 rounded-xl border border-talos-border bg-talos-card p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-talos-accent">
              {lang === "zh" ? "输入当前理智" : lang === "ja" ? "現在の理性を入力" : "Input Current Sanity"}
            </h2>
            <span className="rounded bg-talos-surface px-2 py-0.5 text-[11px] text-talos-cyan">
              {lang === "zh" ? "7分12秒 / 点" : lang === "ja" ? "7分12秒 / 1" : "1 pt / 7m 12s"}
            </span>
          </div>

          <div className="space-y-2">
            <label className="flex justify-between text-xs text-slate-300">
              <span>{lang === "zh" ? "当前理智值" : lang === "ja" ? "現在の理性" : "Current Sanity"}</span>
              <span className="text-talos-muted">0 – {maxCap}</span>
            </label>
            <input
              type="number"
              min={0}
              max={maxCap}
              value={currentSanity}
              onChange={(e) => {
                setCurrentSanity(Math.max(0, Number(e.target.value) || 0));
                syncAnchor();
              }}
              className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-lg font-bold text-white focus:border-talos-accent focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="flex justify-between text-xs text-slate-300">
              <span>
                {lang === "zh"
                  ? "理智上限（随权限等级提升）"
                  : lang === "ja"
                  ? "理性上限（権限レベル）"
                  : "Max Sanity Cap (Authority Level)"}
              </span>
              <span className="text-talos-muted">
                {SANITY_MIN_CAP} – {SANITY_MAX_CAP}
              </span>
            </label>
            <input
              type="number"
              min={SANITY_MIN_CAP}
              max={SANITY_MAX_CAP}
              value={maxCap}
              onChange={(e) => {
                const v = Math.max(SANITY_MIN_CAP, Math.min(SANITY_MAX_CAP, Number(e.target.value) || 125));
                setMaxCap(v);
              }}
              className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-base font-semibold text-white focus:border-talos-accent focus:outline-none"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {capPresets.map((p) => (
                <button
                  key={p.cap}
                  type="button"
                  onClick={() => setMaxCap(p.cap)}
                  className={`rounded px-2 py-1 text-xs font-medium transition ${
                    maxCap === p.cap
                      ? "bg-talos-accent text-black"
                      : "bg-talos-surface text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "目标理智" : lang === "ja" ? "目標理性" : "Target Sanity"}
              </label>
              <input
                type="number"
                min={0}
                max={maxCap}
                value={targetSanity}
                onChange={(e) => setTargetSanity(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-semibold text-white focus:border-talos-accent focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-slate-300">
                {lang === "zh" ? "下点恢复倒计时 (分:秒)" : lang === "ja" ? "次の+1まで (分:秒)" : "Next +1 Timer (m:s)"}
              </label>
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  max={7}
                  value={nextPointMinutes}
                  onChange={(e) => {
                    setNextPointMinutes(Math.max(0, Math.min(7, Number(e.target.value) || 0)));
                    syncAnchor();
                  }}
                  className="w-full rounded-lg border border-talos-border bg-talos-surface px-2 py-2 text-center text-sm font-semibold text-white focus:border-talos-accent focus:outline-none"
                />
                <span className="text-slate-400">:</span>
                <input
                  type="number"
                  min={0}
                  max={59}
                  value={nextPointSeconds}
                  onChange={(e) => {
                    setNextPointSeconds(Math.max(0, Math.min(59, Number(e.target.value) || 0)));
                    syncAnchor();
                  }}
                  className="w-full rounded-lg border border-talos-border bg-talos-surface px-2 py-2 text-center text-sm font-semibold text-white focus:border-talos-accent focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            {lang === "zh" ? (
              <>
                <strong>防爆体提示：</strong>终末地没有自然理智溢出存储，达到上限后会停止恢复（每日自然回复 {SANITY_PER_DAY} 点），记得在回满前上线清掉！
              </>
            ) : lang === "ja" ? (
              <>
                <strong>あふれ注意：</strong>エンドフィールドは上限到達後の自然回復蓄積がありません（1日 {SANITY_PER_DAY} 回復）。上限前に消費しましょう。
              </>
            ) : (
              <>
                <strong>No Overflow Warning:</strong> Arknights: Endfield does not store passive Sanity beyond your cap. Log in before your full-cap time to avoid losing regen ({SANITY_PER_DAY} Sanity/day).
              </>
            )}
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-talos-border bg-talos-card p-6 space-y-5">
          <div className="space-y-3">
            <div className="flex items-end justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-talos-muted">
                  {lang === "zh" ? "实时估算理智" : lang === "ja" ? "現在の推定理性" : "Live Estimated Sanity"}
                </p>
                <p className="mt-1 text-4xl font-black tracking-tight text-white">
                  {stats.liveSanity}{" "}
                  <span className="text-xl font-semibold text-talos-muted">/ {maxCap}</span>
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  stats.isFull
                    ? "bg-red-500/20 text-red-300 border border-red-500/40"
                    : "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                }`}
              >
                {stats.isFull
                  ? lang === "zh"
                    ? "已满（停止恢复）"
                    : lang === "ja"
                    ? "上限到達（停止中）"
                    : "CAPPED (REGEN STOPPED)"
                  : `${lang === "zh" ? "下 1 点：" : lang === "ja" ? "次の+1：" : "Next +1 in "}${formatDuration(stats.secToNext).slice(4)}`}
              </span>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-talos-surface">
              <div
                className={`h-full transition-all duration-500 ${
                  stats.isFull ? "bg-red-500" : "bg-talos-accent"
                }`}
                style={{ width: `${stats.pct}%` }}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-talos-border bg-talos-surface p-4">
              <p className="text-xs text-talos-muted">
                {lang === "zh"
                  ? `距离回满上限 (${maxCap})`
                  : lang === "ja"
                  ? `全回復まで (${maxCap})`
                  : `Time Until Full (${maxCap})`}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-talos-accent">
                {formatDuration(stats.secToFull)}
              </p>
              <p className="mt-1.5 text-xs text-slate-300">
                {lang === "zh" ? "预计满体时间：" : lang === "ja" ? "全回復時刻：" : "Full at: "}
                <strong className="text-white">{formatLocalClock(stats.fullDate)}</strong>
              </p>
            </div>

            <div className="rounded-lg border border-talos-border bg-talos-surface p-4">
              <p className="text-xs text-talos-muted">
                {lang === "zh"
                  ? `距离目标理智 (${Math.min(maxCap, targetSanity)})`
                  : lang === "ja"
                  ? `目標到達まで (${Math.min(maxCap, targetSanity)})`
                  : `Time Until Target (${Math.min(maxCap, targetSanity)})`}
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-talos-cyan">
                {formatDuration(stats.secToTarget)}
              </p>
              <p className="mt-1.5 text-xs text-slate-300">
                {lang === "zh" ? "达标时间：" : lang === "ja" ? "到達時刻：" : "Ready at: "}
                <strong className="text-white">{formatLocalClock(stats.targetDate)}</strong>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="rounded-lg border border-talos-border/70 bg-talos-bg/60 p-3">
              <p className="text-talos-muted">{lang === "zh" ? "1 小时回复" : lang === "ja" ? "1時間回復" : "1 Hour Regen"}</p>
              <p className="mt-1 text-base font-bold text-white">8.33</p>
            </div>
            <div className="rounded-lg border border-talos-border/70 bg-talos-bg/60 p-3">
              <p className="text-talos-muted">{lang === "zh" ? "睡 8 小时回复" : lang === "ja" ? "睡眠8時間" : "8 Hours Sleep"}</p>
              <p className="mt-1 text-base font-bold text-white">66.7</p>
            </div>
            <div className="rounded-lg border border-talos-border/70 bg-talos-bg/60 p-3">
              <p className="text-talos-muted">{lang === "zh" ? "24 小时满天" : lang === "ja" ? "24時間合計" : "24 Hours Full Day"}</p>
              <p className="mt-1 text-base font-bold text-talos-accent">200</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
