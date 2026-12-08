import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="border-t border-gold-dark bg-brand-900 pt-[72px] pb-7 text-sm text-muted-text">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center py-1">
              <span className="font-heading text-2xl text-white">
                My<span className="text-gold">Mortgage</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs">
              MyMortgage is a mortgage brokerage in Dubai, helping homebuyers,
              property investors and homeowners explore home financing options
              across the UAE.
            </p>
          </div>

          <nav aria-label="Products">
            <p className="mb-4 font-heading text-xl font-semibold text-ivory">
              Products
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/products/new-mortgage"
                  className="transition-colors hover:text-gold"
                >
                  New Mortgage
                </Link>
              </li>
              <li>
                <Link
                  href="/products/mortgage-buyout-refinance"
                  className="transition-colors hover:text-gold"
                >
                  Buyout &amp; Refinance
                </Link>
              </li>
              <li>
                <Link
                  href="/products/non-resident-mortgage"
                  className="transition-colors hover:text-gold"
                >
                  Non-Resident Mortgage
                </Link>
              </li>
              <li>
                <Link
                  href="/products/equity-release"
                  className="transition-colors hover:text-gold"
                >
                  Equity Release
                </Link>
              </li>
              <li>
                <Link
                  href="/products/handover-finance"
                  className="transition-colors hover:text-gold"
                >
                  Handover Finance
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="mb-4 font-heading text-xl font-semibold text-ivory">
              Company
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/about-us"
                  className="transition-colors hover:text-gold"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/calculator"
                  className="transition-colors hover:text-gold"
                >
                  Mortgage Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="transition-colors hover:text-gold"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="transition-colors hover:text-gold"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="transition-colors hover:text-gold"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <address className="flex flex-col gap-2 not-italic">
            <p className="mb-2 font-heading text-xl font-semibold text-ivory">
              Contact
            </p>
            <p>My Mortgage Broker LLC</p>
            <p>Dubai, UAE</p>
            <p>Phone, address and hours: to be confirmed by client</p>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs md:flex-row md:justify-between">
          <p className="md:max-w-xl">
            MyMortgage acts as a mortgage intermediary, not a lender. All
            financing is subject to lender eligibility, property valuation,
            applicable terms and final approval. Rates and fees may change.
          </p>
          <p>
            &copy; {new Date().getFullYear()} My Mortgage Broker LLC.
            <Link
              href="/privacy-policy"
              className="ml-3 transition-colors hover:text-gold"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="ml-3 transition-colors hover:text-gold"
            >
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};
