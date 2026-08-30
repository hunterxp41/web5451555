import React from 'react';
import { Link } from "../lib/router";
import { RESEARCH } from "../lib/data";
import { Reveal, Scramble } from "../components/motion";
import { SectionHeader, StatusLabel, ArrowIcon, PageEnd } from "../components/ui";
import { StageTimeline } from "../components/blocks";

const METHOD = [
  {
    index: "01",
    name: "OBSERVE",
    line: "Find a real problem worth the time. Most don't survive this step.",
  },
  {
    index: "02",
    name: "PROTOTYPE",
    line: "Build the smallest honest version. Test against reality, not slides.",
  },
  {
    index: "03",
    name: "DECIDE",
    line: "Product, open research, or archived. All three are valid outcomes.",
  },
];

export default function Research() {
  const track = RESEARCH[0];

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <SectionHeader
        index="02"
        kicker="RESEARCH"
        title="WHAT WE'RE EXPLORING."
        sub="Research is separate from products. Tracks live here while they're exploratory — and only graduate when they become real."
      />

      {/* DTaaS — full record */}
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="lbl text-mut">
              <span className="text-amber">TRACK 01</span>
              <span className="mx-2 text-faint">/</span>
              RESEARCH
            </p>
          </Reveal>
          <h2 className="disp mt-5 text-[clamp(2.4rem,6.5vw,4.6rem)] text-ink">
            <Scramble text={track.name} startOn="mount" duration={650} />
          </h2>
          <Reveal delay={140}>
            <p className="lbl mt-4 text-amber">{track.title}</p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mut">
              {track.description}
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-12">
            <p className="lbl text-faint">WORKING NOTES</p>
          </Reveal>
          <div className="mt-4">
            {track.notes.map((n, i) => (
              <Reveal key={n.index} delay={340 + i * 70}>
                <div className="flex items-baseline gap-5 border-t border-linec px-2 py-5 transition-colors duration-200 hover:bg-panel sm:px-4">
                  <span className="lbl text-amber">{n.index}</span>
                  <p className="text-[16px] text-ink/90">{n.line}</p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-linec" />
          </div>

          <Reveal delay={480} className="mt-10">
            <div className="border border-linec bg-panel/60 p-5 font-mono text-[12px] leading-relaxed tracking-[0.04em] text-mut">
              <p>
                <span className="text-amber">&gt;</span> DTaaS IS NOT A PRODUCT.
              </p>
              <p className="mt-2">
                <span className="text-amber">&gt;</span> No capabilities are claimed beyond
                what's written above. Nothing here is for sale yet.
              </p>
            </div>
          </Reveal>
        </div>

        <aside className="lg:col-span-5">
          <Reveal delay={200}>
            <div className="corners border border-linec bg-panel/70 p-6">
              <p className="lbl-xs text-faint">TRACK FILE</p>
              <dl className="mt-5 space-y-3">
                {track.meta.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between gap-4">
                    <dt className="lbl-xs text-faint">{m.label}</dt>
                    <dd className="lbl-xs text-ink">{m.value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4">
                  <dt className="lbl-xs text-faint">STATUS</dt>
                  <dd>
                    <StatusLabel label={track.status} tone="research" />
                  </dd>
                </div>
              </dl>

              <p className="lbl-xs mt-8 text-faint">STAGE</p>
              <div className="mt-3">
                <StageTimeline current={track.stageIndex} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={320} className="mt-6">
            <Link to="/connect?path=general" className="btn w-full justify-center" data-cursor="OPEN">
              TALK RESEARCH WITH US <ArrowIcon />
            </Link>
          </Reveal>
        </aside>
      </div>

      {/* method */}
      <section className="mt-24">
        <Reveal>
          <p className="lbl text-mut">
            <span className="text-acc">02</span>
            <span className="mx-2 text-faint">/</span>
            HOW RESEARCH RUNS HERE
          </p>
        </Reveal>
        <div className="mt-8">
          {METHOD.map((m, i) => (
            <Reveal key={m.index} delay={i * 80}>
              <div className="group grid grid-cols-12 gap-x-4 border-t border-linec px-2 py-7 transition-colors duration-300 hover:bg-panel sm:px-4">
                <span className="lbl col-span-2 pt-1 text-faint transition-colors group-hover:text-amber sm:col-span-1">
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

      <PageEnd next="03 / SERVICES" to="/services" label="SOFTWARE SERVICES." />
    </div>
  );
}
