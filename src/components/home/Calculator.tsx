"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "../shared/SectionHeader";
import { Reveal } from "../shared/Reveal";


export const Calculator = () => {
  const [loan, setLoan] = useState(1220000);
  const [rate, setRate] = useState(4.25);
  const [years, setYears] = useState(25);

  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  const isValid = loan > 0 && rate >= 0;

  let monthlyPayment = 0;
  if (isValid) {
    if (rate === 0) {
      monthlyPayment = loan / months;
    } else {
      monthlyPayment =
        (loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    }
  }

  return (
    <section className="relative overflow-hidden bg-brand-950 py-26">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-25 -right-50 h-[700px] w-[700px] bg-[radial-gradient(closest-side,rgba(201,174,119,0.16),transparent)]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div>
            <SectionHeader
              dark
              label="Mortgage Calculator"
              title="Know What Your Home Could Cost Each Month"
              description="Estimate your monthly mortgage repayment before you start house hunting. Enter your loan amount, interest rate and loan term to explore your budget."
            />
            <div className="relative mt-8 h-52 overflow-hidden rounded-[26px] bg-brand-900">
              <Image
                src="/images/calculator.jpg"
                alt=""
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-brand-950/50 to-transparent"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-3xl border border-gold/35 bg-brand-900 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.4)] sm:p-8.5">
            <div className="mb-5">
              <label
                htmlFor="loan"
                className="mb-2 block text-sm text-muted-text"
              >
                Loan amount (AED)
              </label>
              <input
                id="loan"
                type="number"
                value={loan}
                onChange={(e) => setLoan(Number(e.target.value))}
                className="w-full rounded-xl border border-brand-700 bg-brand-950 px-4 py-3.5 text-white focus:border-gold focus:outline-none"
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="rate"
                className="mb-2 block text-sm text-muted-text"
              >
                Annual interest rate (%)
              </label>
              <input
                id="rate"
                type="number"
                step="0.05"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full rounded-xl border border-brand-700 bg-brand-950 px-4 py-3.5 text-white focus:border-gold focus:outline-none"
              />
            </div>

            <div className="mb-6">
              <div className="mb-2 flex justify-between text-sm">
                <label htmlFor="years" className="text-muted-text">
                  Term length
                </label>
                <span className="font-semibold text-white">{years} years</span>
              </div>
              <input
                id="years"
                type="range"
                min={3}
                max={25}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-gold"
              />
            </div>

            <div className="border-t border-brand-700 pt-5.5">
              <p className="text-sm text-muted-text">
                Estimated monthly repayment
              </p>
              <p
                aria-live="polite"
                className="my-1 text-5xl leading-[1.1] font-semibold text-gold-light sm:text-[52px]"
              >
                <span className="">AED</span>{" "}
                {isValid
                  ? monthlyPayment.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })
                  : "-"}
              </p>
              <p className="mb-5 text-xs text-muted-text">
                Estimates only. Fees and rate changes may affect costs.
              </p>
              <Link
                href="/contact-us"
                className="block w-full rounded-full bg-linear-to-br from-gold-light to-gold-dark px-7 py-3.5 text-center text-[15px] font-semibold text-brand-950 transition hover:-translate-y-px hover:brightness-110 active:-translate-y-px active:brightness-110"
              >
                Talk to an Advisor
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
