"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { HEALTH_GOALS } from "@/lib/constants";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  healthGoal: string;
  medicalConditions: string;
  message: string;
};

const EMPTY_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  age: "",
  healthGoal: "",
  medicalConditions: "",
  message: "",
};

type FieldErrors = Partial<Record<keyof FormState | "_form", string[]>>;
type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});

    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? { _form: ["Something went wrong. Please try again."] });
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrors({ _form: ["Couldn't reach the server. Check your connection and try again."] });
      setStatus("error");
    }
  }

  function startOver() {
    setForm(EMPTY_FORM);
    setErrors({});
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-6 rounded-xl border border-line bg-surface px-8 py-16 text-center"
      >
        <CheckCircle2 aria-hidden="true" className="text-teal" size={48} />
        <h3 className="font-display text-2xl font-semibold text-ink">
          Thanks — your details are in.
        </h3>
        <p className="max-w-[42ch] text-base text-ink-soft">
          Hamail will review your submission and reach out on the phone
          number or email you provided to schedule your consultation.
        </p>
        <button
          type="button"
          onClick={startOver}
          className="mt-4 rounded-full border border-teal px-6 py-3 font-mono text-sm text-teal transition-colors duration-300 hover:bg-teal/10"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-line bg-surface p-6 md:p-10"
    >
      {errors._form && (
        <p role="alert" className="mb-6 rounded-lg bg-coral/10 px-4 py-3 text-sm text-coral">
          {errors._form[0]}
        </p>
      )}

      <div className="grid gap-4 md:gap-6">
        <Field
          id="fullName"
          label="Full name"
          required
          error={errors.fullName?.[0]}
        >
          <input
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            placeholder="Your Name"
            className={inputClass(!!errors.fullName)}
          />
        </Field>

        <Field
          id="email"
          label="Email address"
          required
          error={errors.email?.[0]}
        >
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="abc@email.com"
            className={inputClass(!!errors.email)}
          />
        </Field>

        <Field
          id="phone"
          label="Phone / WhatsApp"
          required
          error={errors.phone?.[0]}
        >
          <input
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+92 3XX XXXXXXX"
            className={inputClass(!!errors.phone)}
          />
        </Field>

        <Field
          id="age"
          label="Age (optional)"
          error={errors.age?.[0]}
        >
          <input
            type="number"
            inputMode="numeric"
            autoComplete="off"
            min={1}
            max={120}
            value={form.age}
            onChange={(e) => update("age", e.target.value)}
            placeholder="28"
            className={inputClass(!!errors.age)}
          />
        </Field>

        <Field
          id="healthGoal"
          label="Health goal"
          required
          full
          error={errors.healthGoal?.[0]}
        >
          <select
            value={form.healthGoal}
            onChange={(e) => update("healthGoal", e.target.value)}
            className={inputClass(!!errors.healthGoal)}
          >
            <option value="" disabled>
              Select the goal closest to yours
            </option>
            {HEALTH_GOALS.map((goal) => (
              <option key={goal} value={goal}>
                {goal}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id="medicalConditions"
          label="Relevant medical conditions (optional)"
          full
          error={errors.medicalConditions?.[0]}
        >
          <textarea
            autoComplete="off"
            value={form.medicalConditions}
            onChange={(e) => update("medicalConditions", e.target.value)}
            placeholder="e.g. Type 2 diabetes, PCOS, hypertension"
            rows={3}
            className={inputClass(!!errors.medicalConditions)}
          />
        </Field>

        <Field
          id="message"
          label="Anything else you'd like to share (optional)"
          full
          error={errors.message?.[0]}
        >
          <textarea
            autoComplete="off"
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Tell Hamail a bit about your routine, schedule, or what you're hoping to achieve"
            rows={4}
            className={inputClass(!!errors.message)}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex items-center gap-2 rounded-full px-7 py-4 font-mono text-sm font-semibold text-forest-deep shadow-[0_14px_28px_-10px_rgba(255,122,87,0.4)] transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "linear-gradient(120deg, var(--color-coral), var(--color-gold))" }}
        >
          {status === "submitting" && (
            <Loader2 aria-hidden="true" className="animate-spin" size={16} />
          )}
          {status === "submitting" ? "Sending..." : "Send My Details"}
        </button>
        <button
          type="button"
          onClick={startOver}
          className="rounded-full border border-line-strong px-6 py-4 font-mono text-sm text-ink-soft transition-colors duration-300 hover:border-teal hover:text-teal active:scale-[0.98]"
        >
          Clear form
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  full,
  required,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  full?: boolean;
  required?: boolean;
  children: ReactElement<Record<string, unknown>>;
}) {
  const errorId = `${id}-error`;

  const field = React.cloneElement(children, {
    id,
    name: id,
    required: required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  });

  return (
    <div
      className={`flex flex-col gap-2 ${full ? "md:col-span-2" : ""}`}
    >
      <label
        htmlFor={id}
        className="font-mono text-sm uppercase tracking-wider text-ink-soft"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-coral">
            *
          </span>
        )}
      </label>
      {field}
      {error && (
        <span id={errorId} role="alert" className="mt-1 text-sm text-coral">
          {error}
        </span>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `rounded-xl border ${
    hasError ? "border-coral" : "border-line-strong"
  } bg-bg px-4 py-3 text-base text-ink outline-none transition-colors duration-300 focus:border-coral focus:shadow-[0_0_0_3px_rgba(255,122,87,0.15)]`;
}