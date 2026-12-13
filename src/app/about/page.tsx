import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About TalosCalc",
  description: "About TalosCalc — independent browser-side calculators for Arknights: Endfield players.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm leading-relaxed text-slate-300">
      <h1 className="text-2xl font-black text-white">About TalosCalc</h1>
      <p>
        TalosCalc is an independent, lightweight web utility built for{" "}
        <strong>Arknights: Endfield</strong> players who want fast, accurate mathematical tools
        without heavy scripts, mandatory sign-ups, or intrusive popups.
      </p>
      <p>
        Every calculator on TalosCalc runs <strong>100% locally in your browser</strong>. Your
        Sanity counts, Oroberyl savings, pity counters, and Arsenal Ticket budgets never leave your
        device.
      </p>
      <p className="text-xs text-talos-muted">
        TalosCalc is an unofficial fan-made utility and is not affiliated with Hypergryph or
        GRYPHLINE.
      </p>
    </article>
  );
}
