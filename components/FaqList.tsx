type Faq = {
  question: string;
  answer: string;
};

type FaqListProps = {
  title: string;
  faqs: Faq[];
};

export function FaqList({ title, faqs }: FaqListProps) {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:px-10 lg:py-24">
      <h2 className="font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
      <div className="divide-y divide-ink/10 border-y border-ink/10">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold">
              {faq.question}
              <span className="text-2xl font-normal text-moss transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="max-w-2xl pt-4 text-sm leading-7 text-ink/60">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
