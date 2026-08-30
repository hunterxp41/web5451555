import React from 'react';
import { Link } from "../lib/router";
import { PRODUCTS } from "../lib/data";
import { Reveal, Scramble } from "../components/motion";
import { SectionHeader, StatusLabel, ArrowIcon, PageEnd } from "../components/ui";
import { ProductBlock, StageTimeline } from "../components/blocks";

/* ------------------------------ products index ------------------------------ */

export function ProductsIndex() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <SectionHeader
        index="01"
        kicker="PRODUCTS"
        title="WHAT WE'RE BUILDING."
        sub="A small portfolio of software products we're developing across selected domains."
      />

      <div className="mt-10">
        <ProductBlock product={PRODUCTS[0]} index="01" />
        <ProductBlock product={PRODUCTS[1]} index="02" delay={90} />

        {/* unannounced slot */}
        <Reveal delay={160}>
          <div className="grid grid-cols-12 items-center gap-x-4 border-t border-linec px-2 py-9 sm:px-4">
            <span className="lbl col-span-2 text-faint sm:col-span-1">03</span>
            <span className="col-span-10 sm:col-span-7">
              <span className="disp block text-[clamp(1.7rem,4.2vw,2.9rem)] text-faint">
                UNANNOUNCED
              </span>
              <span className="lbl mt-3 block text-faint">NEXT — WHEN IT'S REAL</span>
            </span>
            <span className="col-span-12 flex justify-start sm:col-span-4 sm:justify-end">
              <StatusLabel label="CONCEPT" tone="concept" />
            </span>
          </div>
        </Reveal>
        <div className="border-t border-linec" />
      </div>

      <Reveal className="mt-10">
        <p className="max-w-md font-mono text-[12px] leading-relaxed tracking-[0.04em] text-faint">
          <span className="text-acc">&gt;</span> Product pages expand as products mature. No
          spec theater, no phantom features.
        </p>
      </Reveal>

      <PageEnd next="02 / RESEARCH" to="/research" label="WHAT WE'RE EXPLORING." />
    </div>
  );
}

/* ------------------------------ product detail ------------------------------ */

export function ProductDetail({ slug }: { slug: string }) {
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) return null;

  const nextProduct = PRODUCTS.find((p) => p.slug !== slug);

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <Reveal>
        <Link
          to="/products"
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-mut transition-colors hover:text-acc"
        >
          <ArrowIcon className="rotate-180 transition-transform duration-200 group-hover:-translate-x-1" />
          /PRODUCTS
        </Link>
      </Reveal>

      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Reveal>
            <p className="lbl text-mut">
              <span className="text-acc">PRODUCT</span>
              <span className="mx-2 text-faint">/</span>
              {product.category}
            </p>
          </Reveal>
          <h1 className="disp mt-5 text-[clamp(2.6rem,7.5vw,5.4rem)] text-ink">
            <Scramble text={product.name} startOn="mount" duration={700} />
          </h1>
          <Reveal delay={140}>
            <p className="lbl mt-4 text-acc">{product.title}</p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mut">
              {product.description}
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-12">
            <p className="lbl text-faint">
              {product.brief ? "CURRENT STATE" : "WHAT IT DOES"}
            </p>
          </Reveal>
          <div className="mt-4">
            {product.does.map((d, i) => (
              <Reveal key={d.index} delay={340 + i * 70}>
                <div className="group flex items-baseline gap-5 border-t border-linec px-2 py-5 transition-colors duration-200 hover:bg-panel sm:px-4">
                  <span className="lbl text-acc">{d.index}</span>
                  <p className="text-[16px] text-ink/90">{d.line}</p>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-linec" />
          </div>

          {product.brief && (
            <Reveal delay={420} className="mt-10">
              <div className="border border-linec bg-panel/60 p-5 font-mono text-[12px] leading-relaxed tracking-[0.04em] text-mut">
                <p>
                  <span className="text-acc">&gt;</span> STATUS: INTENTIONALLY BRIEF
                </p>
                <p className="mt-2">
                  <span className="text-acc">&gt;</span> Finivr ships when it's ready. This
                  page grows with the product — not before it.
                </p>
              </div>
            </Reveal>
          )}
        </div>

        <aside className="lg:col-span-4">
          <Reveal delay={200}>
            <div className="corners border border-linec bg-panel/70 p-6">
              <p className="lbl-xs text-faint">PRODUCT FILE</p>

              <dl className="mt-5 space-y-3">
                {product.meta.map((m) => (
                  <div key={m.label} className="flex items-baseline justify-between gap-4">
                    <dt className="lbl-xs text-faint">{m.label}</dt>
                    <dd className="lbl-xs text-ink">{m.value}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-4">
                  <dt className="lbl-xs text-faint">STATUS</dt>
                  <dd>
                    <StatusLabel label={product.status} tone="dev" />
                  </dd>
                </div>
              </dl>

              <p className="lbl-xs mt-8 text-faint">STAGE</p>
              <div className="mt-3">
                <StageTimeline current={product.stageIndex} />
              </div>

              <p className="lbl-xs mt-8 text-faint">NOT PUBLISHED YET</p>
              <ul className="mt-3 space-y-2">
                {product.withheld.map((w) => (
                  <li key={w} className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-faint">
                    <span className="text-acc" aria-hidden="true">
                      ×
                    </span>
                    {w}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-[11px] leading-relaxed tracking-[0.04em] text-faint">
                Published when the product is real.
              </p>
            </div>
          </Reveal>

          <Reveal delay={320} className="mt-6 flex flex-col gap-3">
            <Link to="/connect?path=project" className="btn btn-solid justify-center" data-cursor="OPEN">
              ASK ABOUT {product.name} <ArrowIcon />
            </Link>
            <Link to="/team" className="btn justify-center" data-cursor="OPEN">
              BUILD WITH US
            </Link>
          </Reveal>
        </aside>
      </div>

      <PageEnd
        next={nextProduct ? "PRODUCT" : "02 / RESEARCH"}
        to={nextProduct ? nextProduct.route : "/research"}
        label={nextProduct ? nextProduct.name : "WHAT WE'RE EXPLORING."}
      />
    </div>
  );
}
