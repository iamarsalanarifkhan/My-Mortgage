"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { goldButton } from "@/lib/button-styles";
import { motion } from "motion/react";


import {
  contactSchema,
  type FormValues,
} from "@/lib/validations/contact-schema";

// Input aur select ki ek jaisi styling, ek hi jagah likhi hai
const fieldClass =
  "w-full rounded-xl border border-gold-light bg-white px-4 py-3.5 text-ink focus:border-gold-dark focus:outline-none";

// Error message ki styling
const errorClass = "mt-1.5 text-sm text-destructive";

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
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3.5">
      <div>
        <input
          {...register("fullName")}
          type="text"
          placeholder="Full name"
          aria-label="Full name"
          autoComplete="name"
          className={fieldClass}
        />
        {errors.fullName && (
          <p className={errorClass}>{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("phone")}
          type="tel"
          placeholder="Mobile number with country code"
          aria-label="Mobile number with country code"
          autoComplete="tel"
          className={fieldClass}
        />
        {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          autoComplete="email"
          className={fieldClass}
        />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <select
            {...register("mortgageType")}
            aria-label="Mortgage type"
            className={fieldClass}
          >
            <option value="">Select mortgage type</option>
            <option value="new-mortgage">New Mortgage</option>
            <option value="buyout-refinance">
              Mortgage Buyout / Refinance
            </option>
            <option value="non-resident">Non-Resident Mortgage</option>
            <option value="equity-release">Equity Release</option>
            <option value="handover-finance">Handover Finance</option>
          </select>
          {errors.mortgageType && (
            <p className={errorClass}>{errors.mortgageType.message}</p>
          )}
        </div>

        <div>
          <select
            {...register("residencyStatus")}
            aria-label="UAE residency status"
            className={fieldClass}
          >
            <option value="">Select residency status</option>
            <option value="uae-resident">UAE Resident</option>
            <option value="non-uae-resident">Non-UAE Resident</option>
          </select>
          {errors.residencyStatus && (
            <p className={errorClass}>{errors.residencyStatus.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="flex gap-2.5 text-[12.5px] leading-normal text-ink-soft">
          <input
            type="checkbox"
            {...register("privacyConsent")}
            className="mt-0.5 size-4 shrink-0 accent-brand-900"
          />
          <span>
            I agree to the{" "}
            <Link href="/privacy-policy" className="underline">
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.privacyConsent && (
          <p className={errorClass}>{errors.privacyConsent.message}</p>
        )}
      </div>

      <label className="flex gap-2.5 text-[12.5px] leading-normal text-ink-soft">
        <input
          type="checkbox"
          {...register("marketingConsent")}
          className="mt-0.5 size-4 shrink-0 accent-brand-900"
        />
        <span>I agree to receive marketing updates</span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`${goldButton} w-full disabled:cursor-not-allowed disabled:opacity-60`}
      >
        {isSubmitting ? "Submitting..." : "Request a Callback"}
      </button>

      {submitStatus === "success" && (
        <motion.p
          role="status"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center font-medium text-ink"
        >
          Thank you! Your request has been received.
        </motion.p>
      )}

      {submitStatus === "error" && (
        <p role="alert" className="text-center font-medium text-destructive">
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
};
