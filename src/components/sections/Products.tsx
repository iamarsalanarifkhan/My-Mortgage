import Link from "next/link";
import { products } from "@/data/products";
import { ArrowRight } from "lucide-react";


export const Products = () => {
  return (
    <section className="bg-ivory py-26 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <div>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold text-gold-dark">
            <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
            Mortgage Products
          </p>
          <h2 className="max-w-3xl font-heading text-[clamp(32px,4.5vw,56px)] leading-[1.08] font-semibold text-ink">
            Mortgage Solutions for Every Stage of Your Journey
          </h2>
          <p className="mt-4 max-w-2xl text-ink-soft">
            Buying your first home, investing in Dubai or reviewing your current
            home loan? Explore mortgage options designed around your needs.
          </p>
        </div>

        <ul className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-6">
          {products.map((product, index) => {
            const ProductIcon = product.icon;
            return (
              <li
                key={product.title}
                className={index < 2 ? "md:col-span-3" : "md:col-span-2"}
              >
                <article className="flex flex-col h-full rounded-[13px] border border-[#D8D9CE] bg-white p-8 transition-all duration-300 shadow-[0_2px_12px_rgba(20,40,30,0.04)] hover:-translate-y-1 hover:shadow-sm hover:border-[#C5A15D] hover:shadow-[0_4px_20px_rgba(197,161,93,0.12)] min-h-[340px]">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#123D32]">
                    <ProductIcon className="text-[#C5A15D]" size={24} />
                  </div>

                  <h3 className="font-heading text-3xl font-semibold text-ink">
                    {product.title}
                  </h3>

                  <p className="mt-4 text-base text-[15px] leading-7 min-h-[112px] flex-1 text-ink-soft">
                    {product.description}
                  </p>

                  <Link
                    href={product.slug}
                    className="group mt-auto pt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors duration-300 hover:text-[#C5A15D] "
                  >
                    {product.linkText}
                    <ArrowRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </article>
              </li>
            );

          })}
        </ul>
      </div>
    </section>
  );
};
