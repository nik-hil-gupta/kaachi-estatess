"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { checklistSchema, contactSchema, landownerSchema, nrbConsultSchema, projectEnquirySchema, registerSchema } from "@/lib/validation/forms";
import { Icon } from "@/components/ui/Icon";
import { Choices, Consent, CountryCodeSelect, ErrorSummary, Field, FormAlert, Honeypot, PrivacyLink, SelectWrap, SubmitButton, SuccessPanel, inputProps, useKaachiForm } from "./fields";

const err = (f: UseFormReturn<FieldValues, unknown, unknown>, k: string) => {
  const e = f.formState.errors[k];
  return typeof e?.message === "string" ? e.message : undefined;
};

/* 1 · Register Interest — redirects to /thank-you/ after confirmed delivery */
export function RegisterInterestForm() {
  const router = useRouter();
  const { form, status, onSubmit, onFocusCapture } = useKaachiForm("register", registerSchema, {
    name: "", cc: "+975", phone: "", email: "", country: "", location: "", propertyType: "open", method: "whatsapp", message: "", consent: false,
  });
  const f = form as unknown as UseFormReturn<FieldValues, unknown, unknown>;
  const r = form.register;
  useEffect(() => {
    if (status === "success") router.push(`${routes.thankYou}?from=register`);
  }, [status, router]);

  if (status === "success")
    return (
      <SuccessPanel big title="You're registered." actions={<><Link className="ek-btn ek-btn--navy" href={routes.thankYou}>Continue</Link><Link className="ek-btn ek-btn--secondary" href={routes.developments}>View Developments</Link></>}>
        The Kaachi Estates team will follow up using the contact details you provided.
      </SuccessPanel>
    );

  return (
    <form data-form="register" onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
        <h2 className="ek-h3" style={{ color: "#2C3971" }}>Your details</h2>
        <span className="ek-small ek-muted">About 1 minute</span>
      </div>
      <FormAlert status={status} failMessage="We couldn't register your interest just now — nothing was saved." />
      <ErrorSummary form={f} />
      <Honeypot />
      <Field id="r-name" label="Full name" error={err(f, "name")}>
        <input {...inputProps("r-name", err(f, "name"))} type="text" autoComplete="name" {...r("name")} />
      </Field>
      <div className="ek-field">
        <label className="ek-label" htmlFor="r-phone">Phone number</label>
        <div className="ek-phone">
          <CountryCodeSelect register={r("cc")} />
          <input {...inputProps("r-phone", err(f, "phone"))} type="tel" autoComplete="tel-national" placeholder="17 123 456" {...r("phone")} />
        </div>
      </div>
      <Field id="r-email" label="Email address" error={err(f, "phone") ?? err(f, "email")} help="Give us a phone number, an email, or both.">
        <input {...inputProps("r-email", err(f, "email"), true)} type="email" autoComplete="email" placeholder="you@example.com" {...r("email")} />
      </Field>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 20 }}>
        <Field id="r-country" label="Current country">
          <SelectWrap>
            <select {...inputProps("r-country")} {...r("country")}>
              <option value="">Select…</option>
              {["Bhutan", "Australia", "United Arab Emirates", "Kuwait", "Qatar", "United States", "United Kingdom", "India", "Other"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </SelectWrap>
        </Field>
        <Field id="r-loc" label="Preferred location" optional>
          <SelectWrap>
            <select {...inputProps("r-loc")} {...r("location")}>
              <option value="">Open to options</option>
              <option>Thimphu</option>
              <option>Paro</option>
              <option>Elsewhere in Bhutan</option>
            </select>
          </SelectWrap>
        </Field>
      </div>
      <Choices legend="Property type" optional name="propertyType" register={r("propertyType")} options={[{ value: "apartment", label: "Apartment" }, { value: "house", label: "House" }, { value: "open", label: "Not sure yet" }]} />
      <Choices legend="Preferred contact method" name="method" register={r("method")} options={[{ value: "whatsapp", label: "WhatsApp" }, { value: "phone", label: "Phone call" }, { value: "email", label: "Email" }]} />
      <Field id="r-msg" label="Message" optional error={err(f, "message")}>
        <textarea {...inputProps("r-msg", err(f, "message"))} style={{ minHeight: 104 }} {...r("message")} />
      </Field>
      <Consent register={r("consent")} error={err(f, "consent")}>
        I agree that Kaachi Estates may contact me about its residential developments using the details above. I can withdraw at any time. Read our <PrivacyLink />.
      </Consent>
      <SubmitButton loading={status === "loading"} label="Register My Interest" loadingLabel="Registering…" style={{ minHeight: 56 }} />
    </form>
  );
}

/* 2 · Project Enquiry */
export function ProjectEnquiryForm({ development }: { development: string }) {
  const { form, status, setStatus, onSubmit, onFocusCapture } = useKaachiForm("project", projectEnquirySchema, { name: "", contact: "", message: "", development, consent: false });
  const f = form as unknown as UseFormReturn<FieldValues, unknown, unknown>;
  const r = form.register;
  if (status === "success")
    return (
      <SuccessPanel
        title="Thank you — your enquiry has been received."
        actions={<><Link className="ek-btn ek-btn--navy" href={routes.buyingGuide}>Read the Buying Guide</Link><button type="button" className="ek-btn ek-btn--secondary" onClick={() => { form.reset(); setStatus("idle"); }}>Send another enquiry</button></>}
      >
        The Kaachi Estates team will follow up using the contact details you provided.
      </SuccessPanel>
    );
  return (
    <form data-form="project" onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <FormAlert status={status} failMessage="We couldn't send your enquiry just now." />
      <Honeypot />
      <input type="hidden" {...r("development")} />
      <Field id="pe-name" label="Full name" error={err(f, "name")}>
        <input {...inputProps("pe-name", err(f, "name"))} type="text" autoComplete="name" {...r("name")} />
      </Field>
      <Field id="pe-contact" label="Phone (with country code) or email" error={err(f, "contact")}>
        <input {...inputProps("pe-contact", err(f, "contact"))} type="text" autoComplete="email" placeholder="+975 … or you@example.com" {...r("contact")} />
      </Field>
      <Field id="pe-msg" label="Your question" optional error={err(f, "message")}>
        <textarea {...inputProps("pe-msg", err(f, "message"))} {...r("message")} />
      </Field>
      <Consent register={r("consent")} error={err(f, "consent")}>
        I agree that Kaachi Estates may contact me about this enquiry, as described in the <PrivacyLink />.
      </Consent>
      <SubmitButton loading={status === "loading"} label="Send Enquiry" />
    </form>
  );
}

/* 3 · Contact */
export function ContactForm() {
  const { form, status, setStatus, onSubmit, onFocusCapture } = useKaachiForm("contact", contactSchema, { name: "", email: "", phone: "", topic: "buy", message: "", consent: false });
  const f = form as unknown as UseFormReturn<FieldValues, unknown, unknown>;
  const r = form.register;
  if (status === "success")
    return (
      <SuccessPanel
        title="Thank you — your message has been received."
        actions={<><Link className="ek-btn ek-btn--navy" href="/">Return Home</Link><button type="button" className="ek-btn ek-btn--secondary" onClick={() => { form.reset(); setStatus("idle"); }}>Send another message</button></>}
      >
        The Kaachi Estates team will follow up using the contact details you provided.
      </SuccessPanel>
    );
  return (
    <form data-form="contact" onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <h2 className="ek-h3" style={{ color: "#2C3971" }}>Send us a message</h2>
      <FormAlert status={status} failMessage="We couldn't send your message." />
      <ErrorSummary form={f} />
      <Honeypot />
      <Field id="ct-name" label="Full name" error={err(f, "name")}>
        <input {...inputProps("ct-name", err(f, "name"))} type="text" autoComplete="name" {...r("name")} />
      </Field>
      <Field id="ct-email" label="Email" error={err(f, "email")}>
        <input {...inputProps("ct-email", err(f, "email"))} type="email" autoComplete="email" placeholder="you@example.com" {...r("email")} />
      </Field>
      <Field id="ct-phone" label="Phone with country code" optional error={err(f, "phone")}>
        <input {...inputProps("ct-phone", err(f, "phone"))} type="tel" autoComplete="tel" placeholder="+975 …" {...r("phone")} />
      </Field>
      <Field id="ct-topic" label="What's it about?">
        <SelectWrap>
          <select {...inputProps("ct-topic")} {...r("topic")}>
            <option value="buy">Buying a home</option>
            <option value="nrb">Buying from abroad (NRB)</option>
            <option value="babesa">The Babesa development</option>
            <option value="land">Landowner partnership</option>
            <option value="other">Something else</option>
          </select>
        </SelectWrap>
      </Field>
      <Field id="ct-msg" label="Message" error={err(f, "message")}>
        <textarea {...inputProps("ct-msg", err(f, "message"))} {...r("message")} />
      </Field>
      <Consent register={r("consent")} error={err(f, "consent")}>
        I agree that Kaachi Estates may use these details to respond to me, as described in the <PrivacyLink />.
      </Consent>
      <SubmitButton loading={status === "loading"} label="Send Message" />
    </form>
  );
}

/* 4 · NRB Consultation */
export function NrbConsultForm({ zone }: { zone: string }) {
  const { form, status, setStatus, onSubmit, onFocusCapture } = useKaachiForm("nrb", nrbConsultSchema, { name: "", email: "", zone, time: "evening", consent: false });
  const f = form as unknown as UseFormReturn<FieldValues, unknown, unknown>;
  const r = form.register;
  useEffect(() => {
    form.setValue("zone", zone);
  }, [zone, form]);
  if (status === "success")
    return (
      <SuccessPanel title="Request received." actions={<button type="button" className="ek-btn ek-btn--secondary" onClick={() => { form.reset(); setStatus("idle"); }}>Book another call</button>}>
        We&apos;ll reply by email to agree a call time in your time zone.
      </SuccessPanel>
    );
  return (
    <form data-form="nrb" onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <h3 className="ek-h4" style={{ color: "#2C3971" }}>Request a consultation</h3>
      <FormAlert status={status} failMessage="We couldn't send your request." />
      <Honeypot />
      <input type="hidden" {...r("zone")} />
      <Field id="c-name" label="Full name" error={err(f, "name")}>
        <input {...inputProps("c-name", err(f, "name"))} type="text" autoComplete="name" {...r("name")} />
      </Field>
      <Field id="c-email" label="Email" error={err(f, "email")}>
        <input {...inputProps("c-email", err(f, "email"))} type="email" autoComplete="email" placeholder="you@example.com" {...r("email")} />
      </Field>
      <Choices legend="Preferred time (your local time)" name="time" register={r("time")} options={[{ value: "morning", label: "Morning" }, { value: "afternoon", label: "Afternoon" }, { value: "evening", label: "Evening" }]} />
      <Consent register={r("consent")} error={err(f, "consent")}>
        I agree that Kaachi Estates may contact me about this request, as described in the <PrivacyLink />.
      </Consent>
      <SubmitButton loading={status === "loading"} label="Request a Call" />
    </form>
  );
}

/* 5 · Landowner Partnership */
export function LandownerForm() {
  const { form, status, setStatus, onSubmit, onFocusCapture } = useKaachiForm("landowner", landownerSchema, { name: "", cc: "+975", phone: "", email: "", location: "", size: "", meet: "person", message: "", consent: false });
  const f = form as unknown as UseFormReturn<FieldValues, unknown, unknown>;
  const r = form.register;
  if (status === "success")
    return (
      <SuccessPanel
        title="Thank you — we've received your details."
        actions={<><Link className="ek-btn ek-btn--navy" href="/">Return Home</Link><button type="button" className="ek-btn ek-btn--secondary" onClick={() => { form.reset(); setStatus("idle"); }}>Submit another plot</button></>}
      >
        Our team will be in touch to arrange a conversation, using the contact method you chose.
      </SuccessPanel>
    );
  return (
    <form data-form="landowner" onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <h3 className="ek-h3" style={{ color: "#2C3971" }}>Tell us about your land</h3>
      <p className="ek-small ek-muted">A few details are enough to start. No documents needed yet.</p>
      <FormAlert status={status} failMessage="We couldn't send your details." />
      <Honeypot />
      <Field id="p-name" label="Full name" error={err(f, "name")}>
        <input {...inputProps("p-name", err(f, "name"))} type="text" autoComplete="name" {...r("name")} />
      </Field>
      <div className="ek-field">
        <label className="ek-label" htmlFor="p-phone">Phone (with country code)</label>
        <div className="ek-phone">
          <CountryCodeSelect register={r("cc")} codes={["+975", "+61", "+971", "+965", "+974", "+1", "+44", "+91"]} />
          <input {...inputProps("p-phone", err(f, "phone"))} type="tel" autoComplete="tel-national" {...r("phone")} />
        </div>
        {err(f, "phone") ? <span className="ek-error" id="p-phone-err">{err(f, "phone")}</span> : null}
      </div>
      <Field id="p-email" label="Email" optional error={err(f, "email")}>
        <input {...inputProps("p-email", err(f, "email"))} type="email" autoComplete="email" {...r("email")} />
      </Field>
      <Field id="p-loc" label="Land location" error={err(f, "location")}>
        <input {...inputProps("p-loc", err(f, "location"))} type="text" placeholder="Dzongkhag and area" {...r("location")} />
      </Field>
      <Field id="p-size" label="Approximate size" optional>
        <input {...inputProps("p-size")} type="text" placeholder="e.g. in decimals or acres" {...r("size")} />
      </Field>
      <Choices legend="How would you like to meet?" name="meet" register={r("meet")} options={[{ value: "person", label: "In person" }, { value: "phone", label: "Phone" }, { value: "whatsapp", label: "WhatsApp" }]} />
      <Field id="p-msg" label="Anything else" optional error={err(f, "message")}>
        <textarea {...inputProps("p-msg", err(f, "message"))} {...r("message")} />
      </Field>
      <Consent register={r("consent")} error={err(f, "consent")}>
        I agree that Kaachi Estates may contact me about a possible partnership, as described in the <PrivacyLink />.
      </Consent>
      <SubmitButton loading={status === "loading"} label="Arrange a Conversation" />
    </form>
  );
}

/* 6 · NRB Checklist request */
export function ChecklistForm() {
  const { form, status, onSubmit, onFocusCapture } = useKaachiForm("checklist", checklistSchema, { firstName: "", email: "", country: "", consent: false });
  const f = form as unknown as UseFormReturn<FieldValues, unknown, unknown>;
  const r = form.register;
  if (status === "success")
    return site.nrbChecklistUrl ? (
      <SuccessPanel title="Your checklist is ready." actions={<a className="ek-btn ek-btn--primary" href={site.nrbChecklistUrl} download><Icon name="download" size={20} />Download PDF</a>}>
        Download it now. We&apos;ve also noted your email for the copy you asked for.
      </SuccessPanel>
    ) : (
      <SuccessPanel title="Request received.">
        The printable checklist is being finalised. We&apos;ve noted your email and will send it as soon as it is ready. Everything on the checklist is already listed on this page.
      </SuccessPanel>
    );
  return (
    <form data-form="checklist" onSubmit={onSubmit} onFocusCapture={onFocusCapture} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <span className="ek-icon-wrap"><Icon name="download" /></span>
        <h3 className="ek-h4" style={{ color: "#2C3971" }}>Get a printable copy</h3>
      </div>
      <FormAlert status={status} failMessage="Something went wrong." />
      <Honeypot />
      <Field id="k-name" label="First name" error={err(f, "firstName")}>
        <input {...inputProps("k-name", err(f, "firstName"))} type="text" autoComplete="given-name" {...r("firstName")} />
      </Field>
      <Field id="k-email" label="Email" error={err(f, "email")}>
        <input {...inputProps("k-email", err(f, "email"))} type="email" autoComplete="email" placeholder="you@example.com" {...r("email")} />
      </Field>
      <Field id="k-country" label="Country you live in" optional>
        <input {...inputProps("k-country")} type="text" autoComplete="country-name" {...r("country")} />
      </Field>
      <Consent register={r("consent")} error={err(f, "consent")}>
        Email me the checklist and occasional updates. I can unsubscribe at any time. <PrivacyLink />
      </Consent>
      <SubmitButton loading={status === "loading"} label="Get the Checklist" loadingLabel="Preparing…" />
    </form>
  );
}
