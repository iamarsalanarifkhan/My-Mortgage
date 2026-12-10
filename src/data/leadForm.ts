import { products } from "@/data/products";
export type LeadFormValues = {
  fullName: string;
  phone: string;
  email: string;
  mortgageType: string;
  residency: string;
  privacyConsent: boolean;
  marketingConsent: boolean;
};

const residencyOptions = ["UAE resident", "Non-resident"];

export const initialValues: LeadFormValues = {
  fullName: "",
  phone: "",
  email: "",
  mortgageType: products[0].title,
  residency: "UAE resident",
  privacyConsent: false,
  marketingConsent: false,
};
