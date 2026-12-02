type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

type TestimonialRowProps = {
  title: string;
  testimonials: Testimonial[];
};

export function TestimonialRow({ title, testimonials }: TestimonialRowProps) {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <h2 className="max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-3xl border border-white/15 bg-white/5 p-7">
              <blockquote className="font-display text-2xl leading-9">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-7 text-sm text-white/60">
                <span className="block font-bold text-white">{testimonial.name}</span>
                <span className="mt-1 block">{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
