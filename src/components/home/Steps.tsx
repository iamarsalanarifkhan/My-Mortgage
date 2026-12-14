import { SectionHeader } from "@/components/shared/SectionHeader";
import { steps } from "@/data/steps";
import Link from "next/link";

import GridBackgroundDemo from "../ui/grid-background-demo";

import { Reveal } from "../shared/Reveal";

export const Steps = () => {
  return (
    <section className="bg-linear-to-b from-brand-950 to-brand-900 py-26 relative overflow-hidden">
      {/* <BackgroundBeams /> */}
      <div className="absolute inset-0 z-0">
        <GridBackgroundDemo />
      </div>
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <Reveal>
          <SectionHeader
            dark
            label="How it works"
            title="Your Mortgage in 4 Simple Steps"
            description="From your first conversation to the final transfer, we help you understand what comes next."
          />
        </Reveal>
        <Reveal delay={0.15}>
          <ol className="mt-13 mb-12 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              return (
                <li
                  key={step.title}
                  className="rounded-[20px] border border-brand-700 bg-brand-900/65 px-6.5 py-7.5 transition-colors duration-300 hover:border-gold active:border-gold"
                >
                  <article>
                    <span className="block text-[46px] leading-none font-semibold text-gold">
                      {index + 1}
                    </span>
                    <h3 className="mt-3.5 mb-2.5 font-heading text-2xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-muted-text">
                      {step.description}
                    </p>
                  </article>
                </li>
              );
            })}
          </ol>

          <Link
            href="/contact-us"
            className="rounded-full border border-transparent bg-linear-to-br from-gold-light to-gold-dark px-7 py-3 text-center text-[15px] font-semibold text-brand-950 transition hover:-translate-y-px hover:brightness-110 sm:py-3.5 active:-translate-y-px active:brightness-110 inline-block"
          >
            Start My Mortgage Journey
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
