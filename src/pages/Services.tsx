import React from 'react';
import { Link } from "../lib/router";
import { SERVICES } from "../lib/data";
import { Reveal } from "../components/motion";
import { SectionHeader, ArrowIcon, PageEnd } from "../components/ui";
import { ServiceRow } from "../components/blocks";

const ENGAGEMENT = [
  {
    index: "01",
    name: "SCOPE",
    line: "Short, written, honest. If it doesn't fit, we say so early.",
  },
  {
    index: "02",
    name: "BUILD",
    line: "Visible progress every week. Working software over status decks.",
  },
  {
    index: "03",
    name: "HANDOVER",
    line: "Code you own, documentation that explains, no lock-in games.",
  },
];

export default function Services() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <SectionHeader
        index="03"
        kicker="SERVICES"
        title="SOFTWARE SERVICES."
        sub="Selected software projects across backend, web, automation and AI. We're not a volume agency — we take on work that fits."
      />

      {/* capabilities */}
      <div className="mt-10">
        {SERVICES.map((s, i) => (
          <ServiceRow key={s.index} service={s} delay={i * 60} />
        ))}
        <div className="border-t border-linec" />
      </div>

      {/* capability notes */}
      <section className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="lbl text-faint">CAPABILITY NOTES</p>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          {SERVICES.map((s, i) => (
            <Reveal key={s.index} delay={i * 70}>
              <div className="flex items-baseline gap-5 border-t border-line2 py-4">
                <span className="lbl w-28 flex-none text-acc">{s.name}</span>
                <p className="text-[15px] leading-relaxed text-mut">{s.note}</p>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-line2" />
        </div>
      </section>

      {/* engagement */}
      <section className="mt-24">
        <Reveal>
          <p className="lbl text-mut">
            <span className="text-acc">02</span>
            <span className="mx-2 text-faint">/</span>
            HOW ENGAGEMENT WORKS
          </p>
        </Reveal>
        <div className="mt-8">
          {ENGAGEMENT.map((m, i) => (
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
        <Reveal delay={200} className="mt-6">
          <p className="font-mono text-[12px] tracking-[0.04em] text-faint">
            <span className="text-acc">&gt;</span> Selected projects only. We say no often —
            on purpose.
          </p>
        </Reveal>
      </section>

      <Reveal className="mt-14">
        <Link to="/connect?path=project" className="btn btn-solid" data-cursor="OPEN">
          START A PROJECT <ArrowIcon />
        </Link>
      </Reveal>

      <PageEnd next="04 / TEAM" to="/team" label="BUILD WITH US." />
    </div>
  );
}
