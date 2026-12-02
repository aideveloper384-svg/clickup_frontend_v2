type FormSuccessProps = {
  title: string;
  description: string;
  onReset: () => void;
};

export function FormSuccess({ title, description, onReset }: FormSuccessProps) {
  return (
    <div data-form-success role="status" aria-live="polite" className="flex min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-moss/20 bg-sage/45 p-8 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-moss text-2xl text-white" aria-hidden="true">✓</span>
      <h2 className="mt-6 font-display text-3xl">{title}</h2>
      <p className="mt-4 max-w-md text-sm leading-7 text-ink/60">{description}</p>
      <button type="button" className="button-secondary mt-7" onClick={onReset}>Fill out the form again</button>
    </div>
  );
}
