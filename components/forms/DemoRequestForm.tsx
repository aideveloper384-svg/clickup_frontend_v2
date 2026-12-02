"use client";

import { useState, type FormEvent } from "react";
import { FormSuccess } from "@/components/forms/FormSuccess";

export function DemoRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccess
        title="Your demo request is complete."
        description="This preview does not send or store your details. The success state confirms that the form flow is working without a backend."
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form data-demo-form className="rounded-3xl border border-ink/10 bg-white p-6 shadow-soft sm:p-8" onSubmit={handleSubmit}>
      <div className="border-b border-ink/10 pb-6">
        <h2 className="font-display text-3xl">Make the tour relevant to you.</h2>
        <p className="mt-2 text-sm leading-6 text-ink/55">Four quick details are enough for this no-storage demonstration.</p>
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
          Company size
          <select className="form-input" name="companySize" defaultValue="" required>
            <option value="" disabled>Select a range</option>
            <option value="1-10">1–10 people</option>
            <option value="11-50">11–50 people</option>
            <option value="51-250">51–250 people</option>
            <option value="251-1000">251–1,000 people</option>
            <option value="1001-plus">1,001+ people</option>
          </select>
        </label>
        <label className="form-label">
          Team
          <input className="form-input" type="text" name="team" autoComplete="organization-title" placeholder="Design, operations, product…" required />
        </label>
      </div>
      <button type="submit" className="button-primary mt-7 w-full">Request the demo</button>
      <p className="mt-4 text-center text-xs leading-5 text-ink/45">Nothing is transmitted or saved. Required fields are checked only in your browser.</p>
    </form>
  );
}
