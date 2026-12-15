"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, type DefaultValues, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { submitForm, type FormResult } from "@/lib/forms/actions";
import { COUNTRY_CODES, type FormKind } from "@/lib/validation/forms";
import { routes } from "@/config/navigation";
import { site, whatsappHref } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { track, type EventName } from "@/lib/analytics/events";

export type Status = "idle" | "loading" | "success" | "error" | "not_configured" | "rate_limited";

const CONVERSION: Record<FormKind, EventName> = {
  register: "register_interest",
  project: "project_enquiry",
  contact: "contact_submit",
  nrb: "nrb_consultation",
  landowner: "landowner_enquiry",
  checklist: "checklist_request",
};

/**
 * React Hook Form + Zod on the client, the same Zod schema again on the server.
 * Success is shown only after the server confirms delivery.
 */
export function useKaachiForm<S extends z.ZodType<FieldValues, FieldValues>>(kind: FormKind, schema: S, defaults: DefaultValues<z.input<S>>) {
  const form = useForm<z.input<S>, unknown, z.output<S>>({ resolver: zodResolver(schema as never) as never, defaultValues: defaults, mode: "onTouched" });
  const [status, setStatus] = useState<Status>("idle");
  // Time trap: set after mount (not during prerender) and checked server-side.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const [started, setStarted] = useState(false);

  const onSubmit = (e?: React.BaseSyntheticEvent) => form.handleSubmit(async (values) => {
    setStatus("loading");
    const hp = (document.querySelector(`form[data-form="${kind}"] input[name="website"]`) as HTMLInputElement | null)?.value ?? "";
    let res: FormResult;
    try {
      res = await submitForm(kind, { ...(values as object), website: hp, startedAt: startedAt.current }, window.location.pathname);
    } catch {
      res = { ok: false, status: "error" };
    }
    if (res.ok) {
      setStatus("success");
      track("form_submit_success", { form: kind });
      track(CONVERSION[kind], { form: kind });
      return;
    }
    if (res.status === "invalid") {
      for (const [k, msg] of Object.entries(res.fieldErrors)) form.setError(k as Path<z.input<S>>, { type: "server", message: msg });
      setStatus("idle");
      return;
    }
    track("form_submit_error", { form: kind, reason: res.status });
    setStatus(res.status === "not_configured" ? "not_configured" : res.status === "rate_limited" ? "rate_limited" : "error");
  })(e);

  const onFocusCapture = () => {
    if (!started) {
      setStarted(true);
      track("form_start", { form: kind });
    }
  };

  return { form, status, setStatus, onSubmit, onFocusCapture };
}

export function Honeypot() {
  return (
    <div className="ek-hp" aria-hidden="true">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function FormAlert({ status, failMessage }: { status: Status; failMessage?: string }) {
  if (status === "error")
    return (
      <div className="ek-alert ek-alert--error" role="alert">
        <Icon name="shield" size={20} />
        <span>
          {failMessage ?? "We couldn't send your message just now — nothing was saved."} Please try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </span>
      </div>
    );
  if (status === "not_configured") {
    const wa = whatsappHref();
    return (
      <div className="ek-alert ek-alert--error" role="alert">
        <Icon name="shield" size={20} />
        <span>
          Our online form is not connected yet, so <strong>this message was not sent</strong>. Please email <a href={`mailto:${site.email}`}>{site.email}</a>
          {wa ? (
            <>
              {" "}
              or{" "}
              <a href={wa} target="_blank" rel="noopener noreferrer">
                message us on WhatsApp
              </a>
            </>
          ) : null}
          .
        </span>
      </div>
    );
  }
  if (status === "rate_limited")
    return (
      <div className="ek-alert ek-alert--error" role="alert">
        <Icon name="clock" size={20} />
        <span>
          Too many attempts in a short time. Please wait a few minutes, or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </span>
      </div>
    );
  return null;
}

/** Summary of invalid fields (design: "Please check the highlighted fields"). */
export function ErrorSummary<T extends FieldValues>({ form }: { form: UseFormReturn<T, unknown, unknown> }) {
  const errs = form.formState.errors;
  const n = Object.keys(errs).length;
  if (!form.formState.isSubmitted || n === 0) return null;
  return (
    <div className="ek-alert ek-alert--error" role="alert">
      Please check the {n} highlighted field{n === 1 ? "" : "s"}.
    </div>
  );
}

type FieldProps = {
  id: string;
  label: ReactNode;
  optional?: boolean;
  error?: string;
  help?: ReactNode;
  children: ReactNode;
};

export function Field({ id, label, optional, error, help, children }: FieldProps) {
  return (
    <div className="ek-field">
      <label className="ek-label" htmlFor={id}>
        {label} {optional ? <em>(optional)</em> : null}
      </label>
      {children}
      {help ? (
        <span className="ek-help" id={`${id}-help`}>
          {help}
        </span>
      ) : null}
      {error ? (
        <span className="ek-error" id={`${id}-err`}>
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function inputProps(id: string, error?: string, hasHelp = false) {
  const describedBy = [error ? `${id}-err` : "", hasHelp ? `${id}-help` : ""].filter(Boolean).join(" ") || undefined;
  return { id, className: `ek-input${error ? " is-invalid" : ""}`, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy };
}

export function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <div className="ek-select">
      {children}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export function CountryCodeSelect({ register, codes = COUNTRY_CODES }: { register: ReturnType<UseFormReturn<FieldValues>["register"]>; codes?: readonly string[] }) {
  const names: Record<string, string> = { "+975": "BT", "+61": "AU", "+971": "AE", "+965": "KW", "+974": "QA", "+966": "SA", "+1": "US", "+44": "UK", "+91": "IN" };
  return (
    <SelectWrap>
      <select className="ek-input" aria-label="Country code" {...register}>
        {codes.map((c) => (
          <option key={c} value={c}>
            {c} {names[c]}
          </option>
        ))}
      </select>
    </SelectWrap>
  );
}

export function Choices({ legend, optional, name, options, register }: { legend: string; optional?: boolean; name: string; options: { value: string; label: string }[]; register: ReturnType<UseFormReturn<FieldValues>["register"]> }) {
  return (
    <fieldset style={{ border: 0, margin: 0, padding: 0 }}>
      <legend className="ek-label" style={{ marginBottom: 10 }}>
        {legend} {optional ? <em>(optional)</em> : null}
      </legend>
      <div className="ek-choices">
        {options.map((o) => (
          <label key={o.value} className="ek-choice">
            <input type="radio" value={o.value} {...register} name={name} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Consent({ register, error, children }: { register: ReturnType<UseFormReturn<FieldValues>["register"]>; error?: string; children: ReactNode }) {
  return (
    <>
      <label className="ek-check">
        <input type="checkbox" {...register} aria-invalid={error ? true : undefined} />
        <span>{children}</span>
      </label>
      {error ? <span className="ek-error">{error}</span> : null}
    </>
  );
}

export function PrivacyLink() {
  return <Link href={routes.privacy}>Privacy Policy</Link>;
}

export function SubmitButton({ loading, label, loadingLabel = "Sending…", style }: { loading: boolean; label: string; loadingLabel?: string; style?: React.CSSProperties }) {
  return (
    <button type="submit" className="ek-btn ek-btn--primary ek-btn--block" disabled={loading} aria-busy={loading} style={style}>
      {loading ? (
        <>
          <span className="ek-spinner" aria-hidden="true" />
          {loadingLabel}
        </>
      ) : (
        label
      )}
    </button>
  );
}

export function SuccessPanel({ title, children, actions, big }: { title: string; children: ReactNode; actions?: ReactNode; big?: boolean }) {
  return (
    <div role="status" style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start", padding: big ? "24px 0" : 0 }}>
      <span className="ek-icon-wrap" style={{ background: "#E2EEE7", borderColor: "#B5D2C2", color: "#2F6B4F", ...(big ? { width: 64, height: 64 } : {}) }}>
        <Icon name="check" size={big ? 30 : 26} />
      </span>
      <h3 className={big ? "ek-h2" : "ek-h3"} style={{ color: "#2C3971" }}>
        {title}
      </h3>
      <div className="ek-muted">{children}</div>
      {actions ? <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>{actions}</div> : null}
    </div>
  );
}
