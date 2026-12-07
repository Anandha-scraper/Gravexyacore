"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { submitInquiry } from "@/lib/inquiry";
import { site } from "@/data/site";
import { Arrow } from "@/components/ui/Elements";
import f from "@/styles/Forms.module.css";

const initial = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  description: "",
  timeline: "Exploring options",
  budget: "Prefer to discuss",
};
export default function InquiryForm({
  initialService = "",
  contact = false,
  services = [],
}: {
  initialService?: string;
  contact?: boolean;
  services?: { slug: string; title: string }[];
}) {
  const [fields, setFields] = useState({ ...initial, service: initialService });
  const [step, setStep] = useState(1),
    [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
      "idle",
    );
  const headingRef = useRef<HTMLHeadingElement>(null),
    statusRef = useRef<HTMLDivElement>(null);
  const advanced = useRef(false);
  const pending = useRef(false);
  useEffect(() => {
    if (advanced.current) headingRef.current?.focus();
    advanced.current = true;
  }, [step]);
  useEffect(() => {
    if (status === "success") statusRef.current?.focus();
  }, [status]);
  const change = (key: keyof typeof initial, value: string) =>
    setFields((prev) => ({ ...prev, [key]: value }));
  const advance = (next: number) => {
    setStatus("idle");
    setStep(next);
  };
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;
    if (!contact && step < 4) {
      advance(step + 1);
      return;
    }
    pending.current = true;
    setStatus("sending");
    try {
      await submitInquiry({
        subject: contact
          ? "General inquiry — GravexyaCore"
          : "Project brief — GravexyaCore",
        name: fields.name,
        email: fields.email,
        message: [
          `Company: ${fields.company || "Not provided"}`,
          `Phone: ${fields.phone || "Not provided"}`,
          `Service: ${fields.service || "General inquiry"}`,
          `Project / message: ${fields.description}`,
          `Timeline: ${fields.timeline}`,
          `Budget: ${fields.budget}`,
        ].join("\n"),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  };
  if (status === "success")
    return (
      <div className={f.success} ref={statusRef} tabIndex={-1}>
        <span aria-hidden="true">↗</span>
        <h2>Thanks for reaching out.</h2>
        <p>
          Your {contact ? "message" : "project brief"} has been sent. We’ll use
          the email you provided to continue the conversation.
        </p>
        <Link href="/portfolio">Explore our work →</Link>
      </div>
    );
  const steps = ["You", "The project", "The details", "Review"];
  return (
    <form
      onSubmit={submit}
      className={f.form}
      aria-label={contact ? "General inquiry" : "Project inquiry"}
    >
      {!contact && (
        <ol className={f.steps} aria-label="Project brief progress">
          {steps.map((label, i) => (
            <li key={label} aria-current={step === i + 1 ? "step" : undefined}>
              <span>0{i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      )}
      <h2 ref={headingRef} tabIndex={-1}>
        {contact
          ? "Start a conversation."
          : `${String(step).padStart(2, "0")} / ${["A little about you.", "What are you building?", "A few practical details.", "Check your brief."][step - 1]}`}
      </h2>
      <p className={f.hint}>
        {contact
          ? "For questions, introductions, or anything else."
          : "Complete each step, then review your brief before sending."}
      </p>
      {(contact || step === 1) && (
        <>
          <div className={f.row}>
            <label>
              Your name <span>*</span>
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={120}
                value={fields.name}
                onChange={(e) => change("name", e.target.value)}
              />
            </label>
            <label>
              Email address <span>*</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={fields.email}
                onChange={(e) => change("email", e.target.value)}
              />
            </label>
          </div>
          {!contact && (
            <div className={f.row}>
              <label>
                Company <small>optional</small>
                <input
                  name="company"
                  autoComplete="organization"
                  maxLength={160}
                  value={fields.company}
                  onChange={(e) => change("company", e.target.value)}
                />
              </label>
              <label>
                Phone <small>optional</small>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  value={fields.phone}
                  onChange={(e) => change("phone", e.target.value)}
                />
              </label>
            </div>
          )}
        </>
      )}
      {!contact && step === 2 && (
        <label>
          What kind of help do you need? <span>*</span>
          <select
            required
            name="service"
            value={fields.service}
            onChange={(e) => change("service", e.target.value)}
          >
            <option value="">Choose a service</option>
            {services.map((v) => (
              <option value={v.slug} key={v.slug}>
                {v.title}
              </option>
            ))}
            <option value="not-sure">I’m not sure yet</option>
          </select>
        </label>
      )}
      {(contact || step === 2) && (
        <label>
          {contact ? "Your message" : "Tell us about the project"}{" "}
          <span>*</span>
          <textarea
            name="description"
            required
            rows={5}
            maxLength={6000}
            value={fields.description}
            onChange={(e) => change("description", e.target.value)}
            placeholder={
              contact
                ? "How can we help?"
                : "What should it do, who is it for, and where are you starting from?"
            }
          />
        </label>
      )}
      {!contact && step === 3 && (
        <>
          <label>
            When would you like to start?
            <select
              name="timeline"
              value={fields.timeline}
              onChange={(e) => change("timeline", e.target.value)}
            >
              {[
                "Exploring options",
                "As soon as practical",
                "Within 1–3 months",
                "More than 3 months away",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Budget range <small>optional</small>
            <select
              name="budget"
              value={fields.budget}
              onChange={(e) => change("budget", e.target.value)}
            >
              {[
                "Prefer to discuss",
                "Under ₹1 lakh",
                "₹1–3 lakh",
                "₹3–5 lakh",
                "₹5 lakh and above",
              ].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <p className={f.note}>
            These details help start the conversation. Scope and pricing are
            agreed separately.
          </p>
        </>
      )}
      {!contact && step === 4 && (
        <dl className={f.review}>
          {[
            ["Name", fields.name],
            ["Email", fields.email],
            ["Company", fields.company || "Not provided"],
            ["Phone", fields.phone || "Not provided"],
            [
              "Service",
              services.find((v) => v.slug === fields.service)?.title ||
                "Not sure yet",
            ],
            ["Project", fields.description],
            ["Timeline", fields.timeline],
            ["Budget", fields.budget],
          ].map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {status === "error" && (
        <p className={f.error} role="alert">
          Your message could not be sent. Your details are still here. Please
          try again or email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      <div className={f.controls}>
        {!contact && step > 1 && (
          <button
            type="button"
            className={f.back}
            disabled={status === "sending"}
            onClick={() => advance(step - 1)}
          >
            ← Back
          </button>
        )}
        <button
          type="submit"
          className={f.submit}
          disabled={status === "sending"}
        >
          {status === "sending"
            ? "Sending…"
            : contact
              ? "Send message"
              : step === 4
                ? "Send project brief"
                : step === 3
                  ? "Review brief"
                  : "Continue"}
          <Arrow />
        </button>
      </div>
      <p className={f.privacy}>
        We use these details to respond to your inquiry. Your message is
        delivered through Web3Forms. Fields marked * are required.
      </p>
    </form>
  );
}
