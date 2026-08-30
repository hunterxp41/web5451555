import React, { useEffect, useState } from "react";
import { Link, useRouter } from "../lib/router";
import { NAV, SOCIALS, CONTACT_EMAIL } from "../lib/data";
import { Mark, ExternalLink, ExtIcon } from "./ui";
import { useScrambler } from "./motion";

const COMPANY_LINKS = [
  { label: "TEAM", to: "/team", index: "04" },
  { label: "FOUNDER", to: "/founder", index: "05" },
];

export default function Nav() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const wordmark = useScrambler("AXERYNTECH");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isCompany = path === "/team" || path === "/founder";

  const isActive = (to: string) =>
    to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);

  const mobileLinks = [
    ...NAV.map((n) => ({ ...n })),
    { index: "04", label: "TEAM", to: "/team" },
    { index: "05", label: "FOUNDER", to: "/founder" },
    { index: "06", label: "CONNECT", to: "/connect" },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          scrolled ? "border-linec bg-bg/[0.94]" : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="AxerynTech — home"
            onMouseEnter={() => wordmark.run(420)}
          >
            <Mark className="text-ink transition-colors duration-200 group-hover:text-acc" />
            <span className="disp-2 text-[15px] tracking-[0.06em] text-ink">
              {wordmark.out}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="navlink"
                {...(isActive(item.to) ? { "aria-current": "page" as const } : {})}
              >
                <span className="idx">{item.index}</span>
                {item.label}
              </Link>
            ))}

            <div className="group relative">
              <Link
                to="/team"
                className="navlink"
                aria-haspopup="true"
                {...(isCompany ? { "aria-current": "page" as const } : {})}
              >
                <span className="idx">04</span>
                COMPANY
                <svg width="8" height="6" viewBox="0 0 8 6" fill="none" aria-hidden="true">
                  <path d="M1 1l3 3 3-3" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </Link>
              <div className="dropdown" role="menu">
                {COMPANY_LINKS.map((l) => (
                  <Link key={l.to} to={l.to} role="menuitem">
                    {l.label}
                    <span className="text-faint">{l.index}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/connect"
              className="navlink"
              {...(isActive("/connect") ? { "aria-current": "page" as const } : {})}
            >
              <span className="idx">06</span>
              CONNECT
            </Link>
          </nav>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-mut md:inline-flex">
              <span className="inline-block h-[6px] w-[6px] animate-pulse bg-mint" aria-hidden="true" />
              SYS: ONLINE
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] border border-linec transition-colors hover:border-acc lg:hidden"
            >
              <span
                className={`h-px w-4 bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-4 bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-[65] flex flex-col bg-bg px-6 pb-8 pt-24 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1">
          {mobileLinks.map((l, i) => (
            <Link
              key={l.to}
              to={l.to}
              className={`flex items-baseline gap-4 border-b border-line2 py-4 transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: open ? `${90 + i * 55}ms` : "0ms" }}
              tabIndex={open ? 0 : -1}
            >
              <span className="lbl-xs text-acc">{l.index}</span>
              <span className="disp-2 text-3xl text-ink">{l.label}</span>
              {isActive(l.to) && <span className="lbl-xs ml-auto text-acc">CURRENT</span>}
            </Link>
          ))}
        </nav>
        <div
          className={`mt-8 space-y-4 transition-all delay-300 duration-500 ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <p className="lbl-xs text-faint">DIRECT</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="lbl block text-mut hover:text-acc">
            {CONTACT_EMAIL}
          </a>
          <div className="flex gap-6">
            <ExternalLink href={SOCIALS.companyX} label="AxerynTech on X">
              X — COMPANY
            </ExternalLink>
            <ExternalLink href={SOCIALS.founderLinkedIn} label="Founder on LinkedIn">
              <span className="inline-flex items-center gap-1">
                IN — FOUNDER <ExtIcon />
              </span>
            </ExternalLink>
          </div>
        </div>
      </div>
    </>
  );
}
