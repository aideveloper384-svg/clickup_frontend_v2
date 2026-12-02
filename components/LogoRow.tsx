type LogoRowProps = {
  label: string;
  items: string[];
};

export function LogoRow({ label, items }: LogoRowProps) {
  return (
    <section className="border-y border-ink/10 bg-white/45" aria-label={label}>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-9 lg:px-10">
        <h2 className="text-center text-xs font-bold uppercase tracking-[0.2em] text-ink/45">{label}</h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
          {items.map((item) => (
            <li key={item} className="font-display text-xl text-ink/55">{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
