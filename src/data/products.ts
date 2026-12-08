import { House, RefreshCw, Globe, HandCoins, Building2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
export type Product = {
  slug: string;
  title: string;
  description: string;
  linkText: string;
  icon: LucideIcon;
};

export const products: Product[] = [
  {
    slug: "/products/new-mortgage",
    title: "New Mortgage",
    description:
      "Buying a home in the UAE? Explore home loans that fit your budget, income and property plans. We help you compare suitable offers and apply with confidence.",
    linkText: "Explore Home Loans",
    icon: House,
  },
  {
    slug: "/products/mortgage-buyout-refinance",
    title: "Mortgage Buyout & Refinance",
    description:
      "Already have a mortgage? Explore whether switching lenders could reduce your borrowing costs or improve your loan terms. We help you compare the potential savings and fees.",
    linkText: "Explore Refinancing",
    icon: RefreshCw,
  },
  {
    slug: "/products/non-resident-mortgage",
    title: "Non-Resident Mortgage",
    description:
      "Live outside the UAE? Explore mortgage options for buying property in Dubai and the UAE, with guidance on lender requirements and overseas income documentation.",
    linkText: "Explore Non-Resident Mortgages",
    icon: Globe,
  },
  {
    slug: "/products/equity-release",
    title: "Equity Release",
    description:
      "Own property in the UAE? Explore borrowing against available property equity to fund your next plans, without having to sell your property.",
    linkText: "Explore Equity Release",
    icon: HandCoins,
  },
  {
    slug: "/products/handover-finance",
    title: "Handover Finance",
    description:
      "Is your off-plan property approaching completion? Explore mortgage options to help cover eligible final developer payments and prepare for handover.",
    linkText: "Explore Handover Finance",
    icon: Building2,
  },
];
