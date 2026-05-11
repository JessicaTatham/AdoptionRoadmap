import type { Metadata } from "next";
import { PathwayFinder } from "@/components/PathwayFinder";

export const metadata: Metadata = {
  title: "Pathway Finder",
  description:
    "A free 15-minute finder that ranks the three adoption paths for your situation.",
};

export default function StartPage() {
  return <PathwayFinder />;
}
