"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

type FormValues = {
  name: string;
  email: string;
  company: string;
  size: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyValues: FormValues = {
  name: "",
  email: "",
  company: "",
  size: "",
  message: "",
};

const inputClass =
  "h-11 w-full rounded-lg border border-line bg-[#0a0c0f] px-3.5 text-sm text-ink placeholder:text-faint/60 transition-colors hover:border-line-strong focus:border-volt/50 focus-visible:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function setField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = "Please tell us your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Enter a valid work email.";
    }
    if (values.message.trim().length < 10) {
      next.message = "A sentence or two helps us come prepared.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="panel flex min-h-[520px] flex-col items-center justify-center p-8 text-center">
        <span className="flex size-14 items-center justify-center rounded-full border border-volt/25 bg-volt/10 text-volt">
          <Check className="size-6" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em] text-ink">
          Message received.
        </h2>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Thanks, {values.name.split(" ")[0]}. Someone from the team will reply
          to <span className="text-ink">{values.email}</span> within one business
          day — usually much sooner.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(emptyValues);
            setErrors({});
            setStatus("idle");
          }}
          className="mt-6 text-sm font-medium text-volt underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="panel p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[12px] font-medium text-muted"
          >
            Full name <span className="text-volt">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Maya Chen"
            value={values.name}
            onChange={(event) => setField("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputClass, errors.name && "border-[#f0a1a1]/60")}
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-[11px] text-[#f0a1a1]">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[12px] font-medium text-muted"
          >
            Work email <span className="text-volt">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="maya@company.com"
            value={values.email}
            onChange={(event) => setField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputClass, errors.email && "border-[#f0a1a1]/60")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-[11px] text-[#f0a1a1]">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-[12px] font-medium text-muted"
          >
            Company
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Northwind"
            value={values.company}
            onChange={(event) => setField("company", event.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="size"
            className="mb-2 block text-[12px] font-medium text-muted"
          >
            Team size
          </label>
          <div className="relative">
            <select
              id="size"
              name="size"
              value={values.size}
              onChange={(event) => setField("size", event.target.value)}
              className={cn(
                inputClass,
                "appearance-none pr-9",
                values.size ? "text-ink" : "text-faint/80",
              )}
            >
              <option value="">Select a range</option>
              <option value="1-20">1–20 people</option>
              <option value="21-100">21–100 people</option>
              <option value="101-500">101–500 people</option>
              <option value="500+">500+ people</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-faint" />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-2 block text-[12px] font-medium text-muted"
          >
            What are you trying to answer? <span className="text-volt">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="We have 40k support tickets and no idea which themes are driving churn..."
            value={values.message}
            onChange={(event) => setField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={cn(
              "w-full resize-y rounded-lg border border-line bg-[#0a0c0f] px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-faint/60 transition-colors hover:border-line-strong focus:border-volt/50 focus-visible:outline-none",
              errors.message && "border-[#f0a1a1]/60",
            )}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-[11px] text-[#f0a1a1]">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[260px] text-[10.5px] leading-relaxed text-faint">
          By submitting, you agree to our{" "}
          <a href="/privacy" className="text-muted underline underline-offset-2">
            Privacy Policy
          </a>
          . No newsletters unless you ask.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-volt px-6 text-sm font-medium text-volt-ink transition-colors hover:bg-volt-strong disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Send message
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>

      <p className="mt-4 border-t border-line pt-4 text-[10.5px] text-faint">
        Prefer email? Write to{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-muted underline underline-offset-2 hover:text-ink"
        >
          {site.email}
        </a>
        . We read every one.
      </p>
    </form>
  );
}
