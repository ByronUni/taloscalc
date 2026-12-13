"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "zh" | "ja";

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  locale: string;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  locale: "en-US",
});

const LOCALE_MAP: Record<Lang, string> = {
  en: "en-US",
  zh: "zh-CN",
  ja: "ja-JP",
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("taloscalc_lang") as Lang | null;
      if (saved === "en" || saved === "zh" || saved === "ja") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("taloscalc_lang", next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <LangContext.Provider value={{ lang, setLang, locale: LOCALE_MAP[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

export const TEXT = {
  nav: {
    sanity: { en: "Sanity Timer", zh: "理智倒计时", ja: "理性タイマー" },
    pull: { en: "120-Pull & Oroberyl", zh: "120抽与合成玉", ja: "120連・合成玉" },
    weapon: { en: "Weapon Arsenal", zh: "武器武库池", ja: "武器スカウト" },
  },
  footer: {
    title: {
      en: "TalosCalc — Independent Arknights: Endfield Utility Hub",
      zh: "TalosCalc — 《明日方舟：终末地》独立数值工具站",
      ja: "TalosCalc — アークナイツ：エンドフィールド 計算ツール",
    },
    sub: {
      en: "100% browser-side calculations. No account login, no data uploaded, zero tracking of game credentials.",
      zh: "100% 纯浏览器本地计算，无需登录、不上传任何数据、不触碰游戏账号。",
      ja: "100% ブラウザ上で完結。ログイン不要・データ送信なしで安全に計算できます。",
    },
    disclaimer: {
      en: "Disclaimer: TalosCalc is a fan-made mathematical calculator and is not affiliated with, endorsed by, or sponsored by Hypergryph or GRYPHLINE. All game terms and trademarks belong to their respective owners.",
      zh: "免责声明：TalosCalc 为玩家自制的非官方数值计算工具，与鹰角网络（Hypergryph / GRYPHLINE）无任何隶属或赞助关系。",
      ja: "免責事項：TalosCalc はファンメイドの非公式計算ツールであり、Hypergryph / GRYPHLINE とは無関係です。",
    },
  },
  home: {
    eyebrow: {
      en: "TALOS-II TACTICAL UTILITIES · 100% BROWSER-SIDE",
      zh: "塔卫二战术数值终端 · 100% 纯前端本地计算",
      ja: "タロⅡ 戦術計算ツール · 100% ブラウザ完結",
    },
    h1: {
      en: "Arknights: Endfield Calculators Built for Zero-Waste Planning",
      zh: "《明日方舟：终末地》零浪费理智与抽卡规划工具箱",
      ja: "アークナイツ：エンドフィールド 理性・ガチャ最適化ツール",
    },
    lead: {
      en: "Skip spreadsheets and guesswork. Calculate your exact Sanity cap timestamp, verify whether your Oroberyl and Origeometry can safely hit the 120-pull spark, and budget Arsenal Tickets for signature 6★ weapons—instantly in your browser.",
      zh: "告别手算与表格烦恼。秒算防爆体满理智时间、用精确概率引擎核算合成玉与源石能否稳吃 120 抽大保底，并规划专武武库配额——全部在浏览器本地瞬间完成。",
      ja: "理性あふれ防止タイマー、120連天井と合成玉の確率計算、武庫配給の武器ガチャ予算管理まで、ブラウザだけで瞬時に完了します。",
    },
    ctaSanity: { en: "Launch Sanity Timer", zh: "打开理智倒计时", ja: "理性タイマーを開く" },
    ctaPull: { en: "120-Pull Calculator", zh: "算 120 抽保底", ja: "120連ガチャ計算" },
    cards: [
      {
        href: "/sanity-timer/",
        badge: { en: "NO OVERFLOW ALERT", zh: "防爆体预警", ja: "あふれ防止" },
        title: { en: "Sanity Timer & Cap Calculator", zh: "理智恢复倒计时 & 上限计算器", ja: "理性回復タイマー＆上限計算" },
        desc: {
          en: "Live ticking Sanity tracker (1 pt / 7m 12s, 200/day). See exact local clock time when you hit Authority Level cap (125–360) or reach a target amount.",
          zh: "实时跳秒追踪理智恢复（7分12秒/点，每日200点）。一眼看清达到权限上限（125–360）或目标理智的精确本地时间，彻底告别爆体。",
          ja: "7分12秒ごとに1回復（1日200）をリアルタイム表示。上限（125〜360）到達時刻を正確に算出します。",
        },
        cta: { en: "Open Sanity Timer →", zh: "进入理智计算器 →", ja: "タイマーを使う →" },
      },
      {
        href: "/pull-calculator/",
        badge: { en: "EXACT MARKOV MATH", zh: "精确概率引擎", ja: "厳密確率計算" },
        title: { en: "120-Pull & Oroberyl Calculator", zh: "120 抽井 & 合成玉抽卡计算器", ja: "120連天井＆合成玉計算機" },
        desc: {
          en: "Exact probability engine for Chartered Headhunting: 0.8% base, soft pity at 65 (+5%/pull), 80-pull 50/50 carryover, and 120-pull non-carryover spark.",
          zh: "按终末地特许寻访规则精确演算：0.8% 基础概率、65 抽软保底（每抽 +5%）、80 抽跨池 50/50、120 抽不跨池硬保底。",
          ja: "基礎0.8%、65連から軟天井(+5%/回)、80連引継ぎ50/50、120連非引継ぎ天井を厳密に計算します。",
        },
        cta: { en: "Calculate Pull Odds →", zh: "计算抽卡概率 →", ja: "確率を計算する →" },
      },
      {
        href: "/weapon-calculator/",
        badge: { en: "ARSENAL EXCHANGE", zh: "武库申领专武", ja: "武庫交換" },
        title: { en: "Weapon Banner Calculator", zh: "武器池 & 武库配额计算器", ja: "武器ガチャ＆武庫配給計算機" },
        desc: {
          en: "Plan Arsenal Tickets (1,980 per 10-drop Issue) across 4-Issue 6★ pity and 8-Issue featured PU weapon guarantee.",
          zh: "按每次申领 1,980 武库配额（十连武器），核算 4 次申领 6★ 保底与 8 次申领当期 UP 专武必得缺口。",
          ja: "1回1,980配給（10連）で4回6★確定・8回ピックアップ確定までの必要数を算出します。",
        },
        cta: { en: "Plan Weapon Pulls →", zh: "规划专武配额 →", ja: "武器予算を計算 →" },
      },
    ],
    refTitle: {
      en: "Arknights: Endfield Quick Reference Numbers",
      zh: "《明日方舟：终末地》核心数值速查表",
      ja: "アークナイツ：エンドフィールド 基本仕様早見表",
    },
    refCols: {
      system: { en: "System", zh: "系统模块", ja: "システム" },
      rate: { en: "Core Rate / Cost", zh: "核心速率 / 成本", ja: "レート・消費" },
      rule: { en: "Key Rule to Watch", zh: "必看避坑规则", ja: "注意点" },
    },
    refRows: [
      {
        sys: { en: "Sanity Recovery", zh: "理智自然恢复", ja: "理性自然回復" },
        rate: { en: "1 Sanity / 7m 12s (200 / day)", zh: "1 理智 / 7 分 12 秒（200 / 天）", ja: "1理性 / 7分12秒（200 / 日）" },
        rule: {
          en: "Cap scales 125 → 360; no passive overflow storage",
          zh: "上限随权限等级 125 → 360，无自然溢出存储",
          ja: "上限125→360、あふれ蓄積なし",
        },
      },
      {
        sys: { en: "Chartered Headhunting", zh: "特许寻访（限定角色池）", ja: "特別スカウト（限定キャラ）" },
        rate: {
          en: "500 Oroberyl / pull (1 Origeometry = 75)",
          zh: "500 合成玉 / 抽（1 衍质源石 = 75 合成玉）",
          ja: "500合成玉 / 回（1源石 = 75合成玉）",
        },
        rule: {
          en: "0.8% base, soft pity 65 (+5%/pull), 80 hard pity carries over; 120 spark resets",
          zh: "0.8% 基础，65 抽起每抽 +5%，80 抽保底跨池继承；120 抽 UP 井不继承",
          ja: "基礎0.8%、65連軟天井(+5%)、80連引継ぎあり、120連天井は引継ぎなし",
        },
      },
      {
        sys: { en: "Arsenal Exchange (Weapon)", zh: "武库申领（武器池）", ja: "武庫交換（武器ガチャ）" },
        rate: {
          en: "1,980 Arsenal Tickets / Issue (10 drops)",
          zh: "1,980 武库配额 / 次申领（含 10 把武器）",
          ja: "1,980武庫配給 / 回（10連）",
        },
        rule: {
          en: "4 Issues (40 drops) 6★ pity; 8 Issues (80 drops) featured PU guarantee",
          zh: "4 次申领必出 6★，8 次申领必出当期 UP 专武（非保底 UP 占 25%）",
          ja: "4回(40連)で6★確定、8回(80連)でPU武器確定",
        },
      },
    ],
  },
} as const;
