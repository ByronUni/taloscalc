import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for TalosCalc — browser-side calculators with zero personal data collection.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="max-w-3xl space-y-4 text-sm leading-relaxed text-slate-300">
      <h1 className="text-2xl font-black text-white">Privacy Policy</h1>
      <p className="text-xs text-talos-muted">Last updated: December 13, 2026</p>
      <p>
        TalosCalc respects your privacy. All calculators run entirely inside your web browser; we do
        not collect, store, or transmit your game account credentials, Sanity values, or pull
        histories to any server.
      </p>
      <h2 className="text-base font-bold text-white">Analytics & Advertising</h2>
      <p>
        We may use standard privacy-respecting web analytics and third-party advertising services
        (such as Google AdSense) to keep this site free. Third-party vendors, including Google, may
        use cookies to serve ads based on prior visits. You may opt out of personalized advertising
        via Google Ads Settings.
      </p>
    </article>
  );
}
