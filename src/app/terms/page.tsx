import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for TalosCalc.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm leading-relaxed text-slate-300">
      <h1 className="text-2xl font-black text-white">Terms of Service</h1>
      <p className="text-xs text-talos-muted">Last updated: December 13, 2026</p>
      <p>
        TalosCalc is provided on an &ldquo;as is&rdquo; basis for informational and planning
        purposes only. While we verify our formulas against published in-game rules for Arknights:
        Endfield, exact drop outcomes are determined by official game servers and may change across
        updates.
      </p>
      <p>
        By using this website, you agree that TalosCalc is not liable for in-game currency spending
        decisions.
      </p>
    </article>
  );
}
