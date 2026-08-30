import React, { useEffect, useState } from "react";
import { Link } from "../lib/router";
import { PRODUCTS, RESEARCH, SERVICES } from "../lib/data";
import { Reveal, Scramble } from "../components/motion";
import { SectionHeader, ArrowIcon } from "../components/ui";
import { ProductBlock, ResearchBlock, ServiceRow, Ticker } from "../components/blocks";

function SessionClock() {
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, []);
  const mm = String(Math.floor(sec / 60)).padStart(2, "0");
  const ss = String(sec % 60).padStart(2, "0");
  return (
    <span>
      {mm}:{ss}
    </span>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* schematic decoration */}
      <svg
        className="pointer-events-none absolute -right-10 top-28 hidden w-[420px] opacity-[0.14] xl:block"
        viewBox="0 0 420 300"
        fill="none"
        aria-hidden="true"
      >
        <path d="M20 40 H300 V150 H400" stroke="#7DE2FF" strokeWidth="1" className="dash-flow" />
        <path d="M60 260 H200 V90 H360" stroke="#929292" strokeWidth="1" className="dash-flow" />
        <rect x="292" y="32" width="16" height="16" stroke="#7DE2FF" />
        <rect x="192" y="82" width="16" height="16" stroke="#929292" />
        <rect x="52" y="252" width="16" height="16" stroke="#929292" />
        <circle cx="360" cy="90" r="3" fill="#7DE2FF" />
        <circle cx="400" cy="150" r="3" fill="#929292" />
      </svg>

      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-32 sm:px-10 sm:pt-40">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="lbl text-mut">
                <span className="text-acc">&gt;</span> AXERYNTECH
                <span className="mx-2 text-faint">/</span>
                EARLY-STAGE TECHNOLOGY COMPANY
              </p>
            </Reveal>

            <h1 className="disp mt-7 text-[clamp(3rem,9.5vw,6.9rem)] text-ink">
              <Reveal variant="mask">
                <Scramble text="BUILT," startOn="mount" duration={650} delay={100} />
              </Reveal>
              <Reveal variant="mask" delay={140}>
                <Scramble text="NOT ANNOUNCED." startOn="mount" duration={750} delay={340} />
              </Reveal>
            </h1>

            <Reveal delay={300}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-mut">
                Software products. Specialized services. Selected experiments.
              </p>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/products" className="btn btn-solid" data-cursor="OPEN">
                  PRODUCTS <ArrowIcon />
                </Link>
                <Link to="/team" className="btn" data-cursor="OPEN">
                  BUILD WITH US
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={260}>
              <div className="corners border border-linec bg-panel/70 p-5 font-mono text-[11.5px] leading-[2] tracking-[0.05em] text-mut">
                <p className="lbl-xs mb-3 flex items-center justify-between text-faint">
                  SYS.MONITOR <span className="text-acc">LIVE</span>
                </p>
                <p>
                  <span className="text-acc">&gt;</span> SYS.BOOT ........ OK
                </p>
                <p>
                  <span className="text-acc">&gt;</span> STATUS .......... EARLY-STAGE
                </p>
                <p>
                  <span className="text-acc">&gt;</span> PRODUCTS ........ 02{" "}
                  <span className="text-acc">[IN DEV]</span>
                </p>
                <p>
                  <span className="text-acc">&gt;</span> RESEARCH ........ 01{" "}
                  <span className="text-amber">[RESEARCH]</span>
                </p>
                <p>
                  <span className="text-acc">&gt;</span> SERVICES ........ SELECTED
                </p>
                <p>
                  <span className="text-acc">&gt;</span> MODE ............ BUILDING
                </p>
                <p>
                  <span className="text-acc">&gt;</span> SESSION ......... <SessionClock />
                </p>
                <p className="text-ink">
                  <span className="text-acc">&gt;</span> READY
                  <span className="blink text-acc">_</span>
                </p>
              </div>
              <p className="lbl-xs mt-3 text-right text-faint">REF: AXN—26 / FIRST BUILD</p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={500}>
          <div className="mt-16 flex items-center justify-between gap-6 border-t border-linec pt-5">
            <span className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-faint">
              <span className="scroll-line inline-block h-6 w-px bg-acc" aria-hidden="true" />
              SCROLL
            </span>
            <span className="lbl-xs hidden text-faint sm:block">
              PORTFOLIO — SMALL / DELIBERATE
            </span>
            <span className="lbl-xs text-faint">01 — 06</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />

      {/* 01 — products */}
      <section className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-10">
        <SectionHeader
          index="01"
          kicker="PRODUCTS"
          title="WHAT WE'RE BUILDING."
          sub="A small portfolio of software products we're developing across selected domains."
        />
        <div className="mt-10">
          <ProductBlock product={PRODUCTS[0]} index="01" />
          <ProductBlock product={PRODUCTS[1]} index="02" delay={90} />
          <div className="border-t border-linec" />
        </div>
      </section>

      {/* 02 — research */}
      <section className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-10">
        <SectionHeader
          index="02"
          kicker="RESEARCH"
          title="WHAT WE'RE EXPLORING."
          sub="Separate from products. Research tracks are published when they become real."
        />
        <div className="mt-10">
          <ResearchBlock track={RESEARCH[0]} index="01" />
          <div className="border-t border-linec" />
        </div>
      </section>

      {/* operating principle */}
      <section className="border-y border-linec bg-bg2/40">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-20 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal variant="mask">
              <p className="disp text-[clamp(1.9rem,4.6vw,3.4rem)] text-ink">
                WE PUBLISH WHEN IT'S REAL<span className="text-acc">.</span>
              </p>
            </Reveal>
          </div>
          <div className="flex items-end lg:col-span-4">
            <Reveal delay={150}>
              <p className="max-w-xs font-mono text-[12px] leading-relaxed tracking-[0.04em] text-mut">
                <span className="text-acc">&gt;</span> Products ship when they work.
                <br />
                <span className="text-acc">&gt;</span> Research ships when it means something.
                <br />
                <span className="lbl-xs mt-3 inline-block text-faint">— OPERATING PRINCIPLE 03</span>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — services */}
      <section className="mx-auto max-w-[1440px] px-5 pt-24 sm:px-10">
        <SectionHeader
          index="03"
          kicker="SERVICES"
          title="SOFTWARE SERVICES."
          sub="Selected software projects across backend, web, automation and AI."
        />
        <div className="mt-10">
          {SERVICES.map((s, i) => (
            <ServiceRow key={s.index} service={s} linkTo="/services" delay={i * 60} />
          ))}
          <div className="border-t border-linec" />
        </div>
        <Reveal className="mt-8">
          <Link to="/connect?path=project" className="btn" data-cursor="OPEN">
            START A PROJECT <ArrowIcon />
          </Link>
        </Reveal>
      </section>

      {/* 04 — team */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10">
        <div className="border border-linec bg-panel/50">
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="lbl text-mut">
                  <span className="text-acc">04</span>
                  <span className="mx-2 text-faint">/</span>
                  TEAM
                </p>
              </Reveal>
              <Reveal variant="mask" delay={80}>
                <h2 className="disp mt-5 text-[clamp(2.2rem,5.5vw,3.8rem)] text-ink">
                  BUILD WITH US.
                </h2>
              </Reveal>
              <Reveal delay={180}>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-mut">
                  We're building the first generation of AxerynTech and looking for people who
                  want to build with it. We care about what you can build — not just how
                  polished your résumé looks.
                </p>
              </Reveal>
            </div>
            <div className="flex flex-col items-start justify-end gap-4 lg:col-span-4 lg:items-end">
              <Reveal delay={240} className="flex flex-col items-start gap-4 lg:items-end">
                <Link to="/connect?path=team" className="btn btn-solid" data-cursor="OPEN">
                  JOIN THE TEAM <ArrowIcon />
                </Link>
                <Link to="/team" className="btn" data-cursor="OPEN">
                  VIEW ROLES
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
