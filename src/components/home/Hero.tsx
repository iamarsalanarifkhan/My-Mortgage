import Image from "next/image";
import Link from "next/link";
import { Scale, UserCheck, ShieldCheck } from "lucide-react";

const points = [
  { icon: Scale, label: "Compare Bank Offers" },
  { icon: UserCheck, label: "Expert Mortgage Guidance" },
  { icon: ShieldCheck, label: "End-to-End Support" },
];

export const Hero = () => {
  return (
    <section className="relative flex min-h-svh flex-col justify-center overflow-hidden md:justify-start">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        className="object-cover animate-kenburns motion-reduce:animate-none"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-r from-brand-950/95 via-brand-950/70 to-brand-950/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-brand-950/90 to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-6 pt-20 pb-6 md:flex-1">
        <p className="mb-5 flex items-center gap-3 text-sm font-semibold text-gold">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          Mortgage Broker in Dubai, UAE
        </p>

        <h1 className="max-w-6xl font-heading text-[clamp(36px,min(5.5vw,8svh),80px)] leading-[1.08] font-semibold text-white">
          <span className="block sm:inline">Your Dream Home.</span>{" "}
          <span className="block sm:inline">Your Mortgage.</span>
          <span className="block text-gold">Made Simple.</span>
        </h1>

        <p className="mt-4 mb-6 max-w-[560px] text-[15px] text-muted-text md:text-lg">
          Compare home loan options from UAE banks and find a mortgage that fits
          your needs. From pre-approval to property ownership, we&apos;re with
          you every step of the way.
        </p>

        <div className="grid gap-3.5 sm:w-fit sm:grid-cols-[repeat(2,1fr)]">
          <Link
            href="/contact-us"
            className="rounded-full border border-transparent bg-linear-to-br from-gold-light to-gold-dark px-7 py-3 text-center text-[15px] font-semibold text-brand-950 transition hover:-translate-y-px hover:brightness-110 sm:py-3.5 active:-translate-y-px active:brightness-110"
          >
            Find My Mortgage
          </Link>
          <Link
            href="/calculator"
            className="rounded-full border border-gold px-7 py-3 text-center text-[15px] font-semibold text-white transition hover:bg-gold/10 sm:py-3.5 active:bg-gold/10"
          >
            Calculate My Mortgage
          </Link>
        </div>
      </div>

      <div className="relative z-10 mt-2 px-6 pb-9 md:mt-0">
        <ul className="mx-auto grid max-w-7xl divide-y divide-gold/25 rounded-2xl border border-gold/30 bg-brand-900/60 px-5 backdrop-blur-md md:grid-cols-3 md:divide-x md:divide-y-0 md:rounded-[18px] md:px-0">
          {points.map((point) => (
            <li
              key={point.label}
              className="flex items-center gap-3.5 py-3.5 text-[14.5px] font-medium text-white md:px-6 md:py-5"
            >
              <point.icon size={20} className="text-gold" />
              {point.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
