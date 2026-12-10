type SectionHeaderProps = {
  label?: string;
  title: string;
  description: string;
  dark?: boolean;
  centered?: boolean;
};

export const SectionHeader = ({
  label,
  title,
  description,
  dark = false,
  centered = false,
}: SectionHeaderProps) => {
  return (
    <div className={centered ? "text-center" : ""}>
      {label && (
        <p
          className={`mb-4 flex items-center gap-3 text-sm font-semibold ${
            dark ? "text-gold" : "text-gold-dark"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-px w-8 ${dark ? "bg-gold" : "bg-gold-dark"}`}
          />
          {label}
        </p>
      )}

      <h2
        className={`max-w-3xl font-heading text-[clamp(32px,4.5vw,56px)] leading-[1.08] font-semibold ${
          dark ? "text-white" : "text-ink"
        } ${centered ? "mx-auto" : ""}`}
      >
        {title}
      </h2>
      <p
        className={`mt-4 max-w-2xl ${dark ? "text-muted-text" : "text-ink-soft"} ${centered ? "mx-auto" : ""}`}
      >
        {description}
      </p>
    </div>
  );
};
