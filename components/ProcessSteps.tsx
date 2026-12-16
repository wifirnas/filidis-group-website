type ProcessStep = {
  title: string;
  text: string;
};

type Props = {
  eyebrow: string;
  title: string;
  steps: ProcessStep[];
  className?: string;
};

export function ProcessSteps({ eyebrow, title, steps, className = "" }: Props) {
  return (
    <section className={`px-4 py-14 sm:px-6 sm:py-16 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-[1200px]">
        <p
          className="text-[11px] font-semibold tracking-[0.22em] text-brand-gold"
          style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
        >
          — {eyebrow.toLocaleUpperCase()}
        </p>
        <h2
          className="mt-3 max-w-2xl text-2xl font-normal tracking-tight text-text-heading sm:text-[1.75rem] md:text-3xl"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {title}
        </h2>

        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              {index < steps.length - 1 ? (
                <span
                  className="pointer-events-none absolute right-0 top-6 hidden h-px w-[calc(100%-1.5rem)] translate-x-[calc(50%+0.75rem)] bg-black/10 lg:block"
                  aria-hidden
                />
              ) : null}
              <div className="relative">
                <span
                  className="pointer-events-none absolute -left-1 -top-3 select-none text-6xl font-light leading-none text-black/[0.06] sm:text-7xl"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                  aria-hidden
                >
                  {index + 1}
                </span>
                <h3
                  className="relative pt-8 text-base font-semibold text-brand-navy sm:text-[17px]"
                  style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
                >
                  {step.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-text-muted sm:text-[15px]">
                  {step.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
