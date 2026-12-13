"use client";

import { useMemo, useState } from "react";
import {
  ARSENAL_TICKETS_PER_ISSUE,
  WEAPON_6STAR_ISSUE_PITY,
  WEAPON_FEATURED_ISSUE_PITY,
  calculateArsenalWeaponOdds,
} from "@/lib/endfield-math";
import { useLang } from "@/lib/i18n";

export function WeaponCalculatorClient() {
  const { lang } = useLang();
  const [tickets, setTickets] = useState<number>(7920);
  const [issuesDone, setIssuesDone] = useState<number>(0);
  const [issuesSince6Star, setIssuesSince6Star] = useState<number>(0);

  const result = useMemo(() => {
    const issuesAvailable = Math.floor(Math.max(0, tickets) / ARSENAL_TICKETS_PER_ISSUE);
    const leftoverTickets = Math.max(0, tickets) % ARSENAL_TICKETS_PER_ISSUE;
    const odds = calculateArsenalWeaponOdds(issuesAvailable, issuesDone, issuesSince6Star);
    const ticketShortfall = Math.max(0, odds.ticketsToFeaturedGuarantee - Math.max(0, tickets));

    return {
      issuesAvailable,
      leftoverTickets,
      ticketShortfall,
      isGuaranteed: issuesAvailable >= odds.issuesToFeaturedGuarantee,
      ...odds,
    };
  }, [issuesDone, issuesSince6Star, tickets]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <div className="md:col-span-5 rounded-xl border border-talos-border bg-talos-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-talos-accent">
            {lang === "zh" ? "武库配额与保底计数" : lang === "ja" ? "武庫配給・天井入力" : "Arsenal Tickets & Pity"}
          </h2>
          <span className="rounded bg-talos-surface px-2 py-0.5 text-[11px] text-talos-cyan">
            {lang === "zh" ? "1,980 / 次申领" : lang === "ja" ? "1,980 / 回" : "1,980 / Issue"}
          </span>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">
            {lang === "zh" ? "当前武库配额" : lang === "ja" ? "所持 武庫配給" : "Saved Arsenal Tickets"}
          </label>
          <input
            type="number"
            min={0}
            step={100}
            value={tickets}
            onChange={(e) => setTickets(Math.max(0, Number(e.target.value) || 0))}
            className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-lg font-bold text-white focus:border-talos-accent focus:outline-none"
          />
          <p className="text-[11px] text-talos-muted">
            {lang === "zh"
              ? `吃满 8 次申领必得 UP 专武需 ${(WEAPON_FEATURED_ISSUE_PITY * ARSENAL_TICKETS_PER_ISSUE).toLocaleString()} 配额。`
              : lang === "ja"
              ? `8回PU確定には合計 ${(WEAPON_FEATURED_ISSUE_PITY * ARSENAL_TICKETS_PER_ISSUE).toLocaleString()} 配給が必要です。`
              : `Full 8-Issue PU guarantee costs ${(WEAPON_FEATURED_ISSUE_PITY * ARSENAL_TICKETS_PER_ISSUE).toLocaleString()} tickets.`}
          </p>
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">
            {lang === "zh"
              ? "本武器池已申领次数 (0–7)"
              : lang === "ja"
              ? "本バナー申領済み回数 (0-7)"
              : "Issues Already Pulled on This Weapon Banner (0–7)"}
          </label>
          <input
            type="number"
            min={0}
            max={WEAPON_FEATURED_ISSUE_PITY - 1}
            value={issuesDone}
            onChange={(e) =>
              setIssuesDone(Math.max(0, Math.min(WEAPON_FEATURED_ISSUE_PITY - 1, Number(e.target.value) || 0)))
            }
            className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs text-slate-300">
            {lang === "zh"
              ? "距上次 6★ 武器已申领次数 (0–3)"
              : lang === "ja"
              ? "前回の6★からの回数 (0-3)"
              : "Issues Since Last 6★ Weapon (0–3)"}
          </label>
          <input
            type="number"
            min={0}
            max={WEAPON_6STAR_ISSUE_PITY - 1}
            value={issuesSince6Star}
            onChange={(e) =>
              setIssuesSince6Star(
                Math.max(0, Math.min(WEAPON_6STAR_ISSUE_PITY - 1, Number(e.target.value) || 0))
              )
            }
            className="w-full rounded-lg border border-talos-border bg-talos-surface px-3 py-2 text-sm font-bold text-white focus:border-talos-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="md:col-span-7 flex flex-col justify-between rounded-xl border border-talos-border bg-talos-card p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-talos-muted">
              {lang === "zh"
                ? "拿下当期 UP 6★ 专武概率"
                : lang === "ja"
                ? "ピックアップ 6★ 武器獲得確率"
                : "Chance for Featured 6★ Weapon"}
            </p>
            <p className="mt-1 text-5xl font-black text-talos-accent">
              {(result.probFeatured * 100).toFixed(2)}%
            </p>
            <p className="mt-1 text-xs text-slate-300">
              {lang === "zh" ? (
                <>
                  可申领：<strong className="text-white">{result.issuesAvailable} 次</strong>（共{" "}
                  {result.issuesAvailable * 10} 把武器，余 {result.leftoverTickets.toLocaleString()} 配额）
                </>
              ) : lang === "ja" ? (
                <>
                  予算：<strong className="text-white">{result.issuesAvailable} 回</strong>（計{" "}
                  {result.issuesAvailable * 10} 本、余り {result.leftoverTickets.toLocaleString()} 配給）
                </>
              ) : (
                <>
                  Budget: <strong className="text-white">{result.issuesAvailable} Issues</strong> (
                  {result.issuesAvailable * 10} weapon drops, {result.leftoverTickets.toLocaleString()} leftover tickets)
                </>
              )}
            </p>
          </div>

          <span
            className={`rounded-lg px-3 py-1.5 text-xs font-bold border ${
              result.isGuaranteed
                ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                : "bg-amber-500/15 text-amber-200 border-amber-500/40"
            }`}
          >
            {result.isGuaranteed
              ? lang === "zh"
                ? "8 次申领必得专武"
                : lang === "ja"
                ? "8回PU確定圏内"
                : "8-ISSUE PU GUARANTEED"
              : lang === "zh"
              ? `还差 ${result.ticketShortfall.toLocaleString()} 配额`
              : lang === "ja"
              ? `残り ${result.ticketShortfall.toLocaleString()} 配給`
              : `${result.ticketShortfall.toLocaleString()} Tickets Short`}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-lg border border-talos-border bg-talos-surface p-3.5">
            <p className="text-talos-muted">
              {lang === "zh" ? "下次 6★ 保底" : lang === "ja" ? "次の6★確定まで" : "Next 6★ Guarantee"}
            </p>
            <p className="mt-1 text-xl font-bold text-talos-cyan">
              {result.issuesToNext6Star} {lang === "zh" ? "次申领" : lang === "ja" ? "回" : `Issue${result.issuesToNext6Star > 1 ? "s" : ""}`}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              {lang === "zh" ? "每 4 次（40抽）必出 6★" : lang === "ja" ? "4回(40連)で6★確定" : "4 Issues = 40 weapon drops"}
            </p>
          </div>

          <div className="rounded-lg border border-talos-border bg-talos-surface p-3.5">
            <p className="text-talos-muted">
              {lang === "zh" ? "UP 专武硬保底" : lang === "ja" ? "PU武器確定まで" : "PU Weapon Guarantee"}
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {result.issuesToFeaturedGuarantee}{" "}
              {lang === "zh" ? "次申领" : lang === "ja" ? "回" : `Issue${result.issuesToFeaturedGuarantee > 1 ? "s" : ""}`}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              {lang === "zh" ? "8 次（80抽）必出 UP" : lang === "ja" ? "8回(80連)でPU確定" : "8 Issues = 80 weapon drops"}
            </p>
          </div>

          <div className="rounded-lg border border-talos-border bg-talos-surface p-3.5">
            <p className="text-talos-muted">
              {lang === "zh" ? "必得配额缺口" : lang === "ja" ? "PU確定までの不足" : "Tickets Needed (PU)"}
            </p>
            <p className="mt-1 text-xl font-bold text-white">
              {result.ticketShortfall.toLocaleString()}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              {lang === "zh" ? "非保底 6★ 中 UP 占 25%" : lang === "ja" ? "非確定6★のPU率25%" : "25% PU rate on non-guarantee 6★"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
