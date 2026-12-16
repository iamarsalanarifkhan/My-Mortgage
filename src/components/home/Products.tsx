import Link from "next/link";
import { products } from "@/data/products";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "../shared/SectionHeader";
import { Reveal } from "../shared/Reveal";
import { DotBackground } from "../shared/DotBackground";
import DotBackgroundDemo from "../ui/dot-background-demo";


export const Products = () => {
  return (
    <section className="bg-ivory py-26 text-ink relative overflow-hidden">
      <div className="absolute inset-0 z-0">
      <DotBackgroundDemo />
      </div>
      <div className="mx-auto max-w-7xl px-6 relative">
        <Reveal type="left">
          <SectionHeader
            label="Mortgage Products"
            title="Mortgage Solutions for Every Stage of Your Journey"
            description="Buying your first home, investing in Dubai or reviewing your current home loan? Explore mortgage options designed around your needs."
          />
        </Reveal>

        <ul className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-6">
          {products.map((product, index) => {
            const ProductIcon = product.icon;
            return (
              <li
                key={product.title}
                className={index < 2 ? "md:col-span-3" : "md:col-span-2"}
              >
                <Reveal type="scale" delay={index * 0.1} className="h-full">
                  <article className="flex flex-col h-full rounded-[13px] border border-ivory-2 bg-white p-8 transition-all duration-300 shadow-[0_2px_12px_rgba(20,40,30,0.04)] hover:-translate-y-1 hover:shadow-sm hover:border-gold hover:shadow-[0_4px_20px_rgba(197,161,93,0.12)] min-h-[340px] active:-translate-y-1 active:border-gold active:shadow-[0_4px_20px_rgba(197,161,93,0.12)]">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-950">
                      <ProductIcon className="text-gold" size={24} />
                    </div>

                    <h3 className="font-heading text-3xl font-semibold text-ink">
                      {product.title}
                    </h3>

                    <p className="mt-4 text-base text-[15px] leading-7 min-h-[112px] flex-1 text-ink-soft">
                      {product.description}
                    </p>

                    <Link
                      href={product.slug}
                      className="group mt-auto pt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors duration-300 hover:text-gold active:text-gold"
                    >
                      {product.linkText}
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-active:translate-x-1"
                      />
                    </Link>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
