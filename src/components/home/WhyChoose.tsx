import { whyChoose } from "@/data/whyChoose";
import { SectionHeader } from "../shared/SectionHeader";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export const WhyChoose = () => {
  return (
    <section className="bg-ivory-2 py-26 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-2xl aspect-4/5">
              <Image
                src="/images/why-choose.jpg"
                alt="Mortgage advisor discussing home financing with a couple"
                width={1400}
                height={1750}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div>
              <SectionHeader
                label="Why Glide Mortgage"
                title="Why Choose Glide Mortgage?"
                description="One point of contact. Clear explanations. Support at every stage of your mortgage."
              />

              <ul className="mt-8 mb-8 space-y-4">
                {whyChoose.map((choice) => {
                  const ChoiceIcon = choice.icon;
                  return (
                    <li
                      key={choice.title}
                      className="flex items-start gap-5 rounded-[18px] border border-ivory-2 bg-white p-6"
                    >
                      <div className="shrink-0 pt-1">
                        <ChoiceIcon className="text-gold-dark" size={28} />
                      </div>

                      <article>
                        <h3 className="font-heading text-xl font-semibold text-ink">
                          {choice.title}
                        </h3>

                        <p className="mt-2 text-[15px] leading-6 text-ink-soft">
                          {choice.description}
                        </p>
                      </article>
                    </li>
                  );
                })}
              </ul>

              <Link
                href="/contact-us"
                className="inline-block rounded-full bg-brand-950 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-900 hover:-translate-y-0.5 active:bg-brand-900 active:-translate-y-0.5"
              >
                Talk to a Mortgage Advisor
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
