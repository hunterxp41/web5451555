import React, { type CSSProperties, type ReactNode } from "react";
import { Reveal } from "./motion";

/* ------------------------------ status label ------------------------------- */

type Tone =
  | "concept"
  | "research"
  | "dev"
  | "beta"
  | "live"
  | "archived"
  | "open"
  | "planned"
  | "closed";

const TONE_VAR: Record<Tone, string> = {
  concept: "var(--color-mut)",
  research: "var(--color-amber)",
  dev: "var(--color-acc)",
  beta: "var(--color-mint)",
  live: "var(--color-mint)",
  archived: "var(--color-faint)",
  open: "var(--color-acc)",
  planned: "var(--color-amber)",
  closed: "var(--color-faint)",
};

const PULSING: Tone[] = ["dev", "live", "open"];

export function statusTone(status: string): Tone {
  switch (status) {
    case "CONCEPT":
      return "concept";
    case "RESEARCH":
      return "research";
    case "IN DEVELOPMENT":
      return "dev";
    case "BETA":
      return "beta";
    case "LIVE":
      return "live";
    case "ARCHIVED":
      return "archived";
    case "OPEN":
      return "open";
    case "PLANNED":
      return "planned";
    case "CLOSED":
      return "closed";
    default:
      return "concept";
  }
}

export function StatusLabel({
  label,
  tone,
  className = "",
}: {
  label: string;
  tone: Tone;
  className?: string;
}) {
  const style = { "--sc": TONE_VAR[tone] } as CSSProperties;
  return (
    <span
      className={`status ${className}`}
      style={style}
      {...(PULSING.includes(tone) ? { "data-pulse": "" } : {})}
    >
      <span className="dot" aria-hidden="true" />
      {label}
    </span>
  );
}

/* ------------------------------ section header ----------------------------- */

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  sub?: string;
  id?: string;
}

export function SectionHeader({ index, kicker, title, sub, id }: SectionHeaderProps) {
  return (
    <div id={id} className="border-t border-linec pt-5">
      <Reveal>
        <div className="flex items-baseline justify-between gap-6">
          <p className="lbl text-mut">
            <span className="text-acc">{index}</span>
            <span className="mx-2 text-faint">/</span>
            {kicker}
          </p>
          <p className="lbl-xs hidden text-faint sm:block">SYS.{index}</p>
        </div>
      </Reveal>
      <Reveal variant="mask" delay={80} className="mt-6">
        <h2 className="disp text-[clamp(2.1rem,5.2vw,3.6rem)] text-ink">{title}</h2>
      </Reveal>
      {sub ? (
        <Reveal delay={160}>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-mut">{sub}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

/* ---------------------------------- icons ---------------------------------- */

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`arr ${className}`}
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 5h14M10 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function ExtIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 9L9 2M4 2h5v5" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path d="M1.5 1.5h14v14h-14z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.5 12L8.5 5l4 7" stroke="var(--color-acc)" strokeWidth="1.3" />
    </svg>
  );
}

/* ------------------------------ external link ------------------------------ */

export function ExternalLink({
  href,
  children,
  label,
  className = "",
}: {
  href: string;
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`group inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.12em] uppercase text-mut transition-colors duration-200 hover:text-acc ${className}`}
    >
      {children}
      <ExtIcon className="transition-transform duration-200 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
    </a>
  );
}

/* ------------------------------- page footer -------------------------------- */

export function PageEnd({ next, to, label }: { next: string; to: string; label: string }) {
  return (
    <Reveal className="mt-24">
      <a
        href={`#${to}`}
        data-cursor="NEXT"
        className="group flex items-center justify-between gap-6 border-t border-linec py-8 transition-colors duration-300 hover:bg-panel px-2 sm:px-4"
      >
        <div>
          <p className="lbl-xs text-faint">NEXT — {next}</p>
          <p className="disp-2 mt-2 text-2xl text-ink transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
            {label}
          </p>
        </div>
        <ArrowIcon className="text-acc" />
      </a>
    </Reveal>
  );
}
