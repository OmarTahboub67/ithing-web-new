"use client";

import { useTranslations } from "next-intl";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { submitLead, type Lead, type LeadResult } from "@/lib/leads";

type InvalidField = "name" | "email" | "message";
type Status = "idle" | "sending" | "failed" | LeadResult;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldStyles =
  "min-h-[46px] w-full rounded-xl border border-line bg-surface px-3.5 py-[11px] text-base/(--leading-body) text-ink focus:border-transparent focus:outline-2 focus:outline-offset-1 focus:outline-red";

function findInvalidField(lead: Lead): InvalidField | null {
  if (!lead.name) return "name";
  if (!EMAIL_PATTERN.test(lead.email)) return "email";
  if (!lead.message) return "message";
  return null;
}

/** The full form, or without `interests` a short one: name, email, message. */
export function ContactForm({
  interests,
}: {
  interests?: { id: string; title: string }[];
}) {
  const t = useTranslations("contactForm");
  const errorId = useId();
  const [invalid, setInvalid] = useState<InvalidField | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (name: keyof Lead) => String(data.get(name) ?? "").trim();
    const lead: Lead = {
      name: read("name"),
      email: read("email"),
      phone: read("phone"),
      interest: read("interest"),
      message: read("message"),
    };

    const invalidField = findInvalidField(lead);
    setInvalid(invalidField);
    if (invalidField) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${invalidField}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const result = await submitLead(lead);
      form.reset();
      setStatus(result);
    } catch {
      // Keep what the visitor typed, so they can try again.
      setStatus("failed");
    }
  }

  function clearErrors() {
    setInvalid(null);
    if (status === "failed") setStatus("idle");
  }

  const validation = (field: InvalidField) => ({
    required: true,
    "aria-invalid": invalid === field,
    "aria-describedby": invalid === field ? errorId : undefined,
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onInput={clearErrors}
      className={cn(
        "grid gap-4 min-[521px]:grid-cols-2",
        interests &&
          "rounded-card border border-line bg-card p-[clamp(22px,3vw,36px)]",
      )}
    >
      <Field label={t("name")}>
        <input
          name="name"
          autoComplete="name"
          className={fieldStyles}
          {...validation("name")}
        />
      </Field>
      <Field label={t("email")}>
        <input
          name="email"
          type="email"
          autoComplete="email"
          className={fieldStyles}
          {...validation("email")}
        />
      </Field>
      {interests && (
        <>
          <Field label={t("phone")}>
            <input
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={fieldStyles}
            />
          </Field>
          <Field label={t("interest")}>
            <select name="interest" className={fieldStyles}>
              <option value="">{t("notSure")}</option>
              {interests.map((interest) => (
                <option key={interest.id} value={interest.id}>
                  {interest.title}
                </option>
              ))}
            </select>
          </Field>
        </>
      )}
      <Field label={t("message")} className="col-span-full">
        <textarea
          name="message"
          className={cn(fieldStyles, "min-h-[120px] resize-y")}
          {...validation("message")}
        />
      </Field>
      <p
        id={errorId}
        role="alert"
        className="col-span-full min-h-[1em] text-sm/(--leading-body) text-red"
      >
        {invalid && t(`errors.${invalid}`)}
        {status === "failed" && t("errors.failed")}
      </p>
      <div className="col-span-full">
        <Button type="submit" aria-disabled={status === "sending"}>
          {t("submit")}
        </Button>
      </div>
      <p
        role="status"
        className="col-span-full rounded-[14px] bg-surface p-4 font-medium empty:sr-only"
      >
        {status === "sent" && t("sent")}
        {status === "not-connected" && t("notConnected")}
      </p>
    </form>
  );
}

function Field({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("grid gap-1.5 text-[15px] font-medium", className)}>
      <span>{label}</span>
      {children}
    </label>
  );
}
