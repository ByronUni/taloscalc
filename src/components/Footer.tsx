"use client";

import Link from "next/link";
import { TEXT, useLang } from "@/lib/i18n";

export function Footer() {
  const { lang } = useLang();

  return (
    <footer className="mt-16 border-t border-talos-border bg-talos-surface/70">
      <div className="mx-auto max-w-5xl px-4 py-8 text-xs text-talos-muted">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-slate-200">{TEXT.footer.title[lang]}</p>
            <p className="mt-1">{TEXT.footer.sub[lang]}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/about/" className="hover:text-talos-accent">
              {lang === "zh" ? "关于本站" : lang === "ja" ? "サイトについて" : "About"}
            </Link>
            <Link href="/contact/" className="hover:text-talos-accent">
              {lang === "zh" ? "联系我们" : lang === "ja" ? "お問い合わせ" : "Contact"}
            </Link>
            <Link href="/privacy-policy/" className="hover:text-talos-accent">
              {lang === "zh" ? "隐私政策" : lang === "ja" ? "プライバシー" : "Privacy Policy"}
            </Link>
            <Link href="/terms/" className="hover:text-talos-accent">
              {lang === "zh" ? "服务条款" : lang === "ja" ? "利用規約" : "Terms of Service"}
            </Link>
          </div>
        </div>
        <p className="mt-5 border-t border-talos-border/60 pt-4 text-[11px] text-slate-500">
          {TEXT.footer.disclaimer[lang]}
        </p>
      </div>
    </footer>
  );
}
