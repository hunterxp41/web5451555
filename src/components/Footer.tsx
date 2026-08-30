import React from 'react';
import { Link } from "../lib/router";
import { CONTACT_EMAIL, FOUNDER_EMAIL, SOCIALS } from "../lib/data";
import { ExternalLink, Mark } from "./ui";

const NAV_LINKS = [
  { label: "PRODUCTS", to: "/products" },
  { label: "RESEARCH", to: "/research" },
  { label: "SERVICES", to: "/services" },
  { label: "TEAM", to: "/team" },
  { label: "FOUNDER", to: "/founder" },
  { label: "CONNECT", to: "/connect" },
];

export default function Footer() {
  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-linec bg-bg2/60">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-14 md:grid-cols-4 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <Mark />
              <span className="disp-2 text-[15px] tracking-[0.06em] text-ink">AXERYNTECH</span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-mut">
              Software products. Specialized services. Selected experiments.
            </p>
            <div className="mt-6 flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-faint">
              <span className="inline-block h-[6px] w-[6px] bg-mint" aria-hidden="true" />
              SYSTEM: OPERATIONAL
              <span className="text-linec">|</span>
              REF: AXN.26
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="lbl-xs text-faint">NAVIGATE</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="font-mono text-[12px] tracking-[0.12em] text-mut transition-all duration-200 hover:translate-x-1 hover:text-acc"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="lbl-xs text-faint">SOCIAL</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <ExternalLink href={SOCIALS.founderLinkedIn} label="Founder on LinkedIn">
                  LinkedIn — Founder
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={SOCIALS.founderX} label="Founder on X">
                  X — Founder
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={SOCIALS.companyX} label="AxerynTech on X">
                  X — AxerynTech
                </ExternalLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="lbl-xs text-faint">CONTACT</p>
            <ul className="mt-4 space-y-2.5 font-mono text-[12px] tracking-[0.06em]">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-mut transition-colors duration-200 hover:text-acc"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${FOUNDER_EMAIL}`}
                  className="text-mut transition-colors duration-200 hover:text-acc"
                >
                  {FOUNDER_EMAIL}
                </a>
              </li>
            </ul>
            <p className="lbl-xs mt-6 text-faint">
              FIRST LINE: <span className="text-mut">{CONTACT_EMAIL}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-line2 py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-[0.16em] text-faint">
            © 2026 AXERYNTECH — EARLY-STAGE TECHNOLOGY COMPANY
          </p>
          <p className="lbl-xs hidden text-faint md:block">BUILT, NOT ANNOUNCED.</p>
          <button
            type="button"
            onClick={toTop}
            className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-mut transition-colors hover:text-acc"
          >
            <svg
              width="9"
              height="10"
              viewBox="0 0 9 10"
              fill="none"
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:-translate-y-[2px]"
            >
              <path d="M4.5 9V1M1 4l3.5-3L8 4" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            TOP
          </button>
        </div>
      </div>
    </footer>
  );
}
