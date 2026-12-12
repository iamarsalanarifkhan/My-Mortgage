"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  contactSchema,
  type FormValues,
} from "@/lib/validations/contact-schema";

export const ContactForm = () => {
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(
    null,
  );
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof contactSchema>, unknown, FormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      mortgageType: "",
      residencyStatus: "",
      privacyConsent: false,
      marketingConsent: false,
    },
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitStatus(null);
      try {
        console.log(data);

        setSubmitStatus("success");
      } catch {
        setSubmitStatus("error");
      }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("fullName")} type="text" placeholder="Full name" />
      {errors.fullName && <p>{errors.fullName.message}</p>}

      <input
        {...register("phone")}
        type="tel"
        placeholder="Mobile number with country code"
      />
      {errors.phone && <p>{errors.phone.message}</p>}

      <input {...register("email")} type="email" placeholder="Email" />
      {errors.email && <p>{errors.email.message}</p>}

      <select {...register("mortgageType")}>
        <option value="">Select mortgage type</option>
        <option value="new-mortgage">New Mortgage</option>
        <option value="buyout-refinance">Mortgage Buyout / Refinance</option>
        <option value="non-resident">Non-Resident Mortgage</option>
        <option value="equity-release">Equity Release</option>
        <option value="handover-finance">Handover Finance</option>
      </select>
      {errors.mortgageType && <p>{errors.mortgageType.message}</p>}

      <select {...register("residencyStatus")}>
        <option value="">Select residency status</option>
        <option value="uae-resident">UAE Resident</option>
        <option value="non-uae-resident">Non-UAE Resident</option>
      </select>
      {errors.residencyStatus && <p>{errors.residencyStatus.message}</p>}

      <label>
        <input type="checkbox" {...register("privacyConsent")} />I agree to the
        Privacy Policy
      </label>
      {errors.privacyConsent && <p>{errors.privacyConsent.message}</p>}

      <label>
        <input type="checkbox" {...register("marketingConsent")} />I agree to
        receive marketing updates
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Request a Callback"}
      </button>
      {submitStatus === "success" && (
        <p role="status">Thank you! Your request has been received.</p>
      )}

      {submitStatus === "error" && (
        <p role="alert">Something went wrong. Please try again.</p>
      )}
    </form>
  );
};
