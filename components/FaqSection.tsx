import { FaqJsonLd } from "@/components/JsonLd";

export type FaqItem = { question: string; answer: string };

type Props = {
  title: string;
  items: FaqItem[];
  className?: string;
};

export function FaqSection({ title, items, className = "" }: Props) {
  if (!items.length) return null;

  return (
    <section
      className={`border-t border-black/5 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 ${className}`}
      style={{ background: "linear-gradient(180deg, #FCFCFC 0%, #F4F2EF 100%)" }}
    >
      <FaqJsonLd items={items} />
      <div className="mx-auto max-w-[800px]">
        <h2
          className="text-center text-2xl font-normal tracking-tight text-[#04124d] sm:text-[1.65rem]"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          {title}
        </h2>
        <div className="mx-auto mt-4 h-px max-w-[160px] bg-linear-to-r from-transparent via-brand-gold/80 to-transparent" />
        <dl className="mt-10 space-y-6">
          {items.map((item) => (
            <div key={item.question} className="border-b border-black/6 pb-6 last:border-0 last:pb-0">
              <dt
                className="text-base font-semibold text-[#04124d] sm:text-lg"
                style={{ fontFamily: "var(--font-montserrat), system-ui, sans-serif" }}
              >
                {item.question}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#444] sm:text-[15px]">
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
