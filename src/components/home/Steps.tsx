import { SectionHeader } from "@/components/shared/SectionHeader";
import { steps } from "@/data/steps";
import Link from "next/link";

import GridBackgroundDemo from "../ui/grid-background-demo";

import { Reveal, RevealItem } from "../shared/Reveal";
import { goldButton } from "@/lib/button-styles";

export const Steps = () => {
  return (
    <section className="bg-linear-to-b from-brand-950 to-brand-900 py-26 relative overflow-hidden">
      {/* <BackgroundBeams /> */}
      <div className="absolute inset-0 z-0">
        <GridBackgroundDemo />
      </div>
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <Reveal type="blur">
          <SectionHeader
            dark
            label="How it works"
            title="Your Mortgage in 4 Simple Steps"
            description="From your first conversation to the final transfer, we help you understand what comes next."
          />
        </Reveal>

        <ol className="mt-13 mb-12 grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            return (
              <RevealItem
                key={step.title}
                delay={index * 0.12}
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
              </RevealItem>
            );
          })}
        </ol>
        <Reveal delay={0.2}>
          <Link href="/contact-us" className={goldButton}>
            Start My Mortgage Journey
          </Link>
        </Reveal>
      </div>
    </section>
  );
};
