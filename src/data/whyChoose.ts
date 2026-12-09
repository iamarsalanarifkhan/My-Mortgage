import type { LucideIcon } from "lucide-react";
import { SlidersHorizontal, ShieldCheck, KeyRound } from "lucide-react";
export type WhyChooseItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyChoose: WhyChooseItem[] = [
  {
    title: "More Choice, Less Guesswork",
    description:
      "Explore suitable offers from UAE lenders without navigating every bank on your own.",
    icon: SlidersHorizontal,
  },
  {
    title: "Know Before You Commit",
    description:
      "Understand the rates, fees and terms before choosing your home loan.",
    icon: ShieldCheck,
  },
  {
    title: "Guidance Beyond the Application",
    description:
      "Get help with documentation, lender follow-ups and the next steps towards your property.",
    icon: KeyRound,
  },
];
