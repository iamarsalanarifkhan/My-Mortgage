import { faqs } from "@/data/faqs"
import { SectionHeader } from "../shared/SectionHeader"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "../shared/Reveal";
export const Faqs = () => {
  return (
    <section id="faqs" className="bg-ivory-2 py-26 text-ink">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal type="blur">
          <SectionHeader
            centered
            title="Your Mortgage Questions, Answered"
            description="Get clear answers to common questions about buying and financing property in the UAE."
          />
        </Reveal>

        <Accordion
          type="single"
          collapsible
          defaultValue="faq-1"
          className="mx-auto mt-13 flex max-w-[860px] flex-col gap-3"
        >
          {faqs.map((faq, index) => {
            return (
              <Reveal key={faq.id} delay={index * 0.07}>
                <AccordionItem
                  value={`faq-${faq.id}`}
                  className="rounded-2xl border border-ink/10 bg-white transition-colors duration-200 last:border-b data-[state=open]:border-gold-dark"
                >
                  <AccordionTrigger className="px-6.5 py-5.5 font-heading text-[22px] font-semibold text-ink hover:text-gold-dark hover:no-underline active:text-gold-dark [&>svg]:text-gold-dark">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-6.5 pb-6 text-[15.5px] text-ink-soft">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </Reveal>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
