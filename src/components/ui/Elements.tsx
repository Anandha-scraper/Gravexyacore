import Link from "next/link";
import type { ReactNode } from "react";
import s from "@/styles/Site.module.css";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
    >
      <path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}
export function Action({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={`${s.action} ${secondary ? s.secondary : ""}`}>
      {children}
      <Arrow />
    </Link>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className={s.eyebrow}>
      <span />
      {children}
    </p>
  );
}
export function Intro({
  label,
  title,
  accent,
  description,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <section className={`${s.container} ${s.intro}`}>
      <Eyebrow>{label}</Eyebrow>
      <h1>
        {title} {accent && <span>{accent}</span>}
      </h1>
      <p className={s.lead}>{description}</p>
    </section>
  );
}
export function ConnectCTA() {
  return (
    <section className={`${s.container} ${s.connectCTA}`}>
      <div>
        <Eyebrow>A good place to start</Eyebrow>
        <h2>
          What could we
          <br />
          build <span>together?</span>
        </h2>
      </div>
      <div>
        <p>
          A new idea, a better workflow, or a product ready for its next
          chapter. Tell us where you want to go.
        </p>
        <Action href="/lets-connect">Let’s Connect</Action>
      </div>
    </section>
  );
}
export function FAQ({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <div className={s.faq}>
      {items.map((item) => (
        <details key={item.question}>
          <summary>
            {item.question}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
