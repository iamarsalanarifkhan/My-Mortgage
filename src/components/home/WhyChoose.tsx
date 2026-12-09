import { whyChoose } from "@/data/whyChoose";
import { SectionHeader } from "../shared/SectionHeader";
import Link from "next/link";
import Image from "next/image";

export const WhyChoose = () => {
  return (
    <section className="bg-ivory-2 py-26 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-2xl aspect-4/5">
            <Image
              src="/images/why-choose.jpg"
              alt="Mortgage advisor discussing home financing with a couple"
              width={1400}
              height={1750}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <SectionHeader
              label="Why Glide Mortgage"
              title="Why Choose Glide Mortgage?"
              description="One point of contact. Clear explanations. Support at every stage of your mortgage."
            />

            <ul>
              {whyChoose.map((choice) => {
                const ChoiceIcon = choice.icon;
                return (
                  <li key={choice.title}>
                    <article>
                      <div>
                        <ChoiceIcon className="text-gold" size={24} />
                      </div>
                      <h3>{choice.title}</h3>
                      <p>{choice.description}</p>
                    </article>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact-us"
              className="rounded-full border border-transparent bg-linear-to-br from-gold-light to-gold-dark px-7 py-3 text-center text-[15px] font-semibold text-brand-950 transition hover:-translate-y-px hover:brightness-110 sm:py-3.5 active:-translate-y-px active:brightness-110 inline-block"
            >
              Talk to a Mortgage Advisor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
