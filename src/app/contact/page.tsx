import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact TalosCalc for bug reports, rate updates, or calculator suggestions.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm leading-relaxed text-slate-300">
      <h1 className="text-2xl font-black text-white">Contact TalosCalc</h1>
      <p>
        Spotted a game balance update, pity rule change, or have an idea for a new Arknights:
        Endfield calculator? We welcome feedback from the community.
      </p>
      <div className="rounded-xl border border-talos-border bg-talos-card p-5 text-xs space-y-2">
        <p>
          <strong className="text-white">Email:</strong>{" "}
          <span className="text-talos-accent">contact@taloscalc.example</span> (replace with your
          domain email before AdSense review)
        </p>
        <p className="text-talos-muted">
          Please include the calculator page URL and any relevant patch notes when reporting a
          formula update.
        </p>
      </div>
    </article>
  );
}
