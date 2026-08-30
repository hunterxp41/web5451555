import React from 'react';
import { Link } from "../lib/router";
import { ROLES } from "../lib/data";
import { Reveal } from "../components/motion";
import { SectionHeader, ArrowIcon, PageEnd } from "../components/ui";
import { RoleRow } from "../components/blocks";

const HIRING = [
  {
    index: "01",
    name: "SHOW",
    line: "Send something you built — a repo, a demo, a tool you actually use. Anything real.",
  },
  {
    index: "02",
    name: "TALK",
    line: "A technical conversation about how you think and build. Not an interrogation.",
  },
  {
    index: "03",
    name: "BUILD",
    line: "A short, paid collaboration on real work before anything formal is signed.",
  },
];

export default function Team() {
  const openCount = ROLES.filter((r) => r.status === "OPEN").length;

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <SectionHeader
        index="04"
        kicker="TEAM"
        title="BUILD WITH US."
        sub="We're building the first generation of AxerynTech and looking for people who want to build with it."
      />

      <Reveal delay={150} className="mt-10">
        <div className="border-l-2 border-acc py-1 pl-6">
          <p className="max-w-2xl text-xl font-medium leading-relaxed text-ink sm:text-2xl">
            We care about what you can build — not just how polished your résumé looks.
          </p>
        </div>
      </Reveal>

      {/* roles */}
      <div className="mt-14">
        <Reveal>
          <div className="flex items-baseline justify-between">
            <p className="lbl text-faint">OPEN POSITIONS</p>
            <p className="lbl-xs text-faint">
              {openCount} OPEN / {ROLES.length} TRACKED
            </p>
          </div>
        </Reveal>
        <div className="mt-5">
          {ROLES.map((r, i) => (
            <RoleRow key={r.index} role={r} delay={i * 60} />
          ))}
          <div className="border-t border-linec" />
        </div>
        <Reveal delay={200} className="mt-6">
          <p className="font-mono text-[12px] tracking-[0.04em] text-faint">
            <span className="text-acc">&gt;</span> PLANNED roles open as the portfolio grows.
            CLOSED means we're set — for now.
          </p>
        </Reveal>
      </div>

      {/* hiring method */}
      <section className="mt-24">
        <Reveal>
          <p className="lbl text-mut">
            <span className="text-acc">02</span>
            <span className="mx-2 text-faint">/</span>
            HOW WE HIRE
          </p>
        </Reveal>
        <div className="mt-8">
          {HIRING.map((m, i) => (
            <Reveal key={m.index} delay={i * 80}>
              <div className="group grid grid-cols-12 gap-x-4 border-t border-linec px-2 py-7 transition-colors duration-300 hover:bg-panel sm:px-4">
                <span className="lbl col-span-2 pt-1 text-faint transition-colors group-hover:text-acc sm:col-span-1">
                  {m.index}
                </span>
                <span className="disp-2 col-span-10 text-2xl text-ink transition-transform duration-300 group-hover:translate-x-1.5 sm:col-span-4">
                  {m.name}
                </span>
                <span className="col-span-10 col-start-3 mt-2 max-w-lg text-[15px] leading-relaxed text-mut sm:col-span-6 sm:col-start-auto sm:mt-1">
                  {m.line}
                </span>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-linec" />
        </div>
      </section>

      <Reveal className="mt-14 flex flex-wrap items-center gap-6">
        <Link to="/connect?path=team" className="btn btn-solid" data-cursor="OPEN">
          JOIN THE TEAM <ArrowIcon />
        </Link>
        <p className="font-mono text-[12px] tracking-[0.04em] text-faint">
          No role fits? <span className="text-mut">GENERAL works too.</span>
        </p>
      </Reveal>

      <PageEnd next="05 / FOUNDER" to="/founder" label="AMIRHOSSEIN PADKAN." />
    </div>
  );
}
