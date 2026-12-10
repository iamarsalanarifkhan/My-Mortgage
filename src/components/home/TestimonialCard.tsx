"use client";
import { useState } from "react";
import type { Testimonial } from "@/data/testimonials";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <figure className="flex h-full flex-col rounded-[20px] border border-ivory-2 bg-white p-7.5">
      <span
        aria-hidden="true"
        className="font-heading text-[56px] leading-[0.6] font-semibold text-gold-dark"
      >
        “
      </span>
      <div className="flex-1">
      <blockquote>
        <p className={`mt-3.5 mb-3 text-ink ${expanded ? "" : "line-clamp-6"}`}>
          {testimonial.quote}
        </p>
      </blockquote>
      {testimonial.quote.length > 220 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mb-4 self-start text-sm font-semibold text-gold-dark transition-colors hover:text-brand-950 active:text-brand-950"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
      </div>
      <figcaption className="flex flex-col">
        <span className="text-[15px] font-bold text-ink">
          {testimonial.name}
        </span>
        <span className="text-sm text-ink-soft">{testimonial.label}</span>
      </figcaption>
    </figure>
  );
};
