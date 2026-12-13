import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";

export const metadata: Metadata = {
  title: "Arknights: Endfield Calculators — Sanity Timer, 120-Pull & Weapon Odds",
  description:
    "Fast, 100% browser-side Arknights: Endfield calculators: real-time Sanity recovery timer, 120-pull Chartered Headhunting & Oroberyl planner, and Arsenal Exchange weapon banner odds.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
