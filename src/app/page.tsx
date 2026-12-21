import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Arknights: Endfield Calculators — 120-Pull Oroberyl (60,000), Sanity & Weapon",
  description:
    "Fast browser-side Arknights: Endfield calculators: 120-pull & Oroberyl planner (60,000 Oroberyl = 120 pulls), live Sanity recovery timer (7m 12s/pt), and Arsenal Exchange weapon banner odds.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
