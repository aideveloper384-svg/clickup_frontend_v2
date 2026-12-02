"use client";

import { useState, type FormEvent } from "react";
import { FormSuccess } from "@/components/forms/FormSuccess";

export function SalesContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccess
        title="Your sales request is complete."
        description="This preview does not send or store your note. You can review the success flow here without creating a backend or retaining personal information."
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form data-sales-form className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft sm:p-8" onSubmit={handleSubmit}>
      <div className="border-b border-ink/10 pb-6">
        <h2 className="font-display text-3xl">Start with a little context.</h2>
        <p className="mt-2 text-sm leading-6 text-ink/55">Tell us what you are trying to make clearer for your team.</p>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="form-label">
          Full name
          <input className="form-input" type="text" name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="form-label">
          Work email
          <input className="form-input" type="email" name="email" autoComplete="email" inputMode="email" placeholder="you@company.example" required />
        </label>
        <label className="form-label">
          Company
          <input className="form-input" type="text" name="company" autoComplete="organization" placeholder="Your organization" required />
        </label>
        <label className="form-label">
          Phone <span className="font-normal text-ink/40">(optional)</span>
          <input className="form-input" type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="A number where we can reach you" />
        </label>
        <label className="form-label sm:col-span-2">
          What would you like to discuss?
          <textarea className="form-input min-h-36 resize-y" name="message" placeholder="Share a challenge, a goal, or a question about Northstar." required />
        </label>
      </div>
      <button type="submit" className="button-primary mt-7 w-full">Prepare sales request</button>
      <p className="mt-4 text-center text-xs leading-5 text-ink/45">Nothing is transmitted or saved. Required fields are checked only in your browser.</p>
    </form>
  );
}
