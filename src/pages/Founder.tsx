import React, { type CSSProperties } from "react";
import { FOUNDER, FOUNDER_EMAIL, SOCIALS } from "../lib/data";
import { Reveal, Scramble } from "../components/motion";
import { ExternalLink, PageEnd } from "../components/ui";

export default function Founder() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="lbl text-mut">
              <span className="text-acc">05</span>
              <span className="mx-2 text-faint">/</span>
              FOUNDER
            </p>
          </Reveal>

          <h1 className="disp mt-6 text-[clamp(2.5rem,7vw,5rem)] text-ink">
            <Reveal variant="mask">
              <Scramble text="AMIRHOSSEIN" startOn="mount" duration={700} delay={80} />
            </Reveal>
            <Reveal variant="mask" delay={120}>
              <Scramble text="PADKAN" startOn="mount" duration={700} delay={320} />
            </Reveal>
          </h1>

          <Reveal delay={220}>
            <span className="status mt-6" style={{ "--sc": "var(--color-ink)" } as CSSProperties}>
              <span className="dot" aria-hidden="true" />
              {FOUNDER.role}
            </span>
          </Reveal>

          <Reveal delay={300}>
            <blockquote className="mt-10 max-w-xl">
              <p className="text-xl leading-relaxed text-ink/90 sm:text-2xl">
                <span className="mr-3 font-mono text-acc" aria-hidden="true">
                  &gt;
                </span>
                {FOUNDER.statement}
              </p>
            </blockquote>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-8 font-mono text-[13px] tracking-[0.06em] text-acc">
              {FOUNDER.signature}
            </p>
          </Reveal>

          <Reveal delay={460} className="mt-12">
            <div className="border-t border-linec pt-6">
              <p className="lbl text-faint">ORIENTATION</p>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-mut">
                Engineering-led and product-first. The current work is AxerynAdapt, Finivr,
                and the DTaaS research track — a deliberately small surface, taken seriously,
                with decisions made for years rather than quarters.
              </p>
            </div>
          </Reveal>
        </div>

        <aside className="lg:col-span-5">
          <Reveal delay={260}>
            <div className="corners border border-linec bg-panel/70 p-6">
              <p className="lbl-xs text-faint">CURRENT FOCUS</p>
              <ul className="mt-4 space-y-3">
                {FOUNDER.focus.map((f) => (
                  <li key={f.label} className="flex items-center justify-between gap-4">
                    <span className="lbl text-ink">{f.label}</span>
                    <span
                      className={`lbl-xs ${
                        f.tone === "research" ? "text-amber" : "text-acc"
                      }`}
                    >
                      {f.value}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="lbl-xs mt-8 text-faint">APPROACH</p>
              <ul className="mt-4 space-y-2.5">
                {FOUNDER.approach.map((a) => (
                  <li key={a} className="flex items-baseline gap-3 text-[14px] leading-relaxed text-mut">
                    <span className="text-acc" aria-hidden="true">
                      +
                    </span>
                    {a}
                  </li>
                ))}
              </ul>

              <p className="lbl-xs mt-8 text-faint">DIRECT</p>
              <div className="mt-4 flex flex-col gap-3">
                <ExternalLink href={SOCIALS.founderLinkedIn} label="Amirhossein Padkan on LinkedIn">
                  LinkedIn
                </ExternalLink>
                <ExternalLink href={SOCIALS.founderX} label="Amirhossein Padkan on X">
                  X
                </ExternalLink>
                <a
                  href={`mailto:${FOUNDER_EMAIL}`}
                  className="w-fit font-mono text-[12px] tracking-[0.06em] text-mut transition-colors duration-200 hover:text-acc"
                >
                  {FOUNDER_EMAIL}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={380} className="mt-6">
            <p className="font-mono text-[11px] leading-relaxed tracking-[0.04em] text-faint">
              <span className="text-acc">&gt;</span> For company matters, use{" "}
              <a href="mailto:axeryntech@gmail.com" className="text-mut hover:text-acc">
                axeryntech@gmail.com
              </a>{" "}
              — founder channels are for direct conversation.
            </p>
          </Reveal>
        </aside>
      </div>

      <PageEnd next="06 / CONNECT" to="/connect" label="LET'S CONNECT." />
    </div>
  );
}
