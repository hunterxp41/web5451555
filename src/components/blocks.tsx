import React from 'react';
import { Link } from "../lib/router";
import {
  STAGES,
  TICKER_ITEMS,
  type Product,
  type ResearchTrack,
  type Role,
  type Service,
} from "../lib/data";
import { Reveal, useScrambler } from "./motion";
import { ArrowIcon, StatusLabel, statusTone } from "./ui";

/* ------------------------------- product row ------------------------------- */

export function ProductBlock({
  product,
  index,
  delay = 0,
}: {
  product: Product;
  index: string;
  delay?: number;
}) {
  const { out, run } = useScrambler(product.name);

  return (
    <Reveal delay={delay}>
      <Link
        to={product.route}
        data-cursor="OPEN"
        onMouseEnter={() => run(430)}
        className="group relative grid grid-cols-12 items-start gap-x-4 gap-y-4 border-t border-linec px-2 py-9 transition-colors duration-300 hover:bg-panel sm:px-4"
      >
        <span
          className="absolute bottom-0 left-0 top-0 w-[2px] origin-top scale-y-0 bg-acc transition-transform duration-300 group-hover:scale-y-100"
          aria-hidden="true"
        />
        <span className="lbl col-span-2 pt-2 text-faint transition-colors duration-300 group-hover:text-acc sm:col-span-1">
          {index}
        </span>

        <span className="col-span-10 sm:col-span-7">
          <span className="disp block text-[clamp(1.7rem,4.2vw,2.9rem)] text-ink">
            {out}
          </span>
          <span className="lbl mt-3 block text-mut">{product.title}</span>
          <span className="mt-3 block max-w-md text-[15px] leading-relaxed text-mut">
            {product.description}
          </span>
        </span>

        <span className="col-span-12 flex flex-wrap items-center gap-3 sm:col-span-4 sm:flex-col sm:items-end sm:gap-3">
          <span className="lbl-xs text-faint">{product.category}</span>
          <StatusLabel label={product.status} tone={statusTone(product.status)} />
          <span className="flex h-10 w-10 items-center justify-center border border-linec text-mut transition-all duration-300 group-hover:border-acc group-hover:text-acc">
            <ArrowIcon />
          </span>
        </span>
      </Link>
    </Reveal>
  );
}

/* ------------------------------- research row ------------------------------ */

export function ResearchBlock({ track, index }: { track: ResearchTrack; index: string }) {
  const { out, run } = useScrambler(track.name);

  return (
    <Reveal>
      <div
        onMouseEnter={() => run(430)}
        className="group relative grid grid-cols-12 items-start gap-x-4 gap-y-4 border-t border-linec px-2 py-9 transition-colors duration-300 hover:bg-panel sm:px-4"
      >
        <span
          className="absolute bottom-0 left-0 top-0 w-[2px] origin-top scale-y-0 bg-amber transition-transform duration-300 group-hover:scale-y-100"
          aria-hidden="true"
        />
        <span className="lbl col-span-2 pt-2 text-faint sm:col-span-1">{index}</span>
        <div className="col-span-10 sm:col-span-7">
          <h3 className="disp block text-[clamp(1.7rem,4.2vw,2.9rem)] text-ink">{out}</h3>
          <p className="lbl mt-3 block text-mut">{track.title}</p>
          <p className="mt-3 max-w-md text-[15px] leading-relaxed text-mut">
            {track.description}
          </p>
        </div>
        <div className="col-span-12 flex flex-wrap items-center gap-3 sm:col-span-4 sm:flex-col sm:items-end">
          <span className="lbl-xs text-faint">RESEARCH TRACK</span>
          <StatusLabel label={track.status} tone={statusTone(track.status)} />
          <Link
            to="/research"
            className="lbl-xs border border-linec px-3 py-2 text-mut transition-colors duration-200 hover:border-acc hover:text-acc"
          >
            VIEW TRACK →
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

/* -------------------------------- service row ------------------------------ */

export function ServiceRow({
  service,
  linkTo,
  delay = 0,
}: {
  service: Service;
  linkTo?: string;
  delay?: number;
}) {
  const inner = (
    <>
      <span className="lbl col-span-2 pt-3 text-faint transition-colors duration-300 group-hover:text-acc sm:col-span-1">
        {service.index}
      </span>
      <span className="col-span-10 sm:col-span-5">
        <span className="disp-2 block text-[clamp(1.4rem,3vw,2.1rem)] text-ink transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-acc">
          {service.name}
        </span>
      </span>
      <span className="lbl col-span-8 col-start-3 pt-3 text-mut sm:col-span-4 sm:col-start-auto sm:text-right">
        {service.items}
      </span>
      <span className="col-span-2 col-start-11 hidden items-center justify-end sm:flex">
        <ArrowIcon className="text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-acc" />
      </span>
    </>
  );

  return (
    <Reveal delay={delay}>
      {linkTo ? (
        <Link
          to={linkTo}
          data-cursor="OPEN"
          className="group relative grid grid-cols-12 gap-x-4 border-t border-linec px-2 py-7 transition-colors duration-300 hover:bg-panel sm:px-4"
        >
          {inner}
        </Link>
      ) : (
        <div className="group relative grid grid-cols-12 gap-x-4 border-t border-linec px-2 py-7 transition-colors duration-300 hover:bg-panel sm:px-4">
          {inner}
        </div>
      )}
    </Reveal>
  );
}

/* --------------------------------- role row -------------------------------- */

export function RoleRow({ role, delay = 0 }: { role: Role; delay?: number }) {
  const closed = role.status === "CLOSED";
  return (
    <Reveal delay={delay}>
      <div
        className={`group grid grid-cols-12 items-center gap-x-4 gap-y-2 border-t border-linec px-2 py-6 transition-colors duration-300 sm:px-4 ${
          closed ? "opacity-50" : "hover:bg-panel"
        }`}
      >
        <span className="lbl col-span-2 text-faint sm:col-span-1">{role.index}</span>
        <span className="col-span-10 sm:col-span-4">
          <span className="disp-2 block text-lg text-ink sm:text-xl">{role.name}</span>
        </span>
        <span className="lbl col-span-8 col-start-3 text-mut sm:col-span-4 sm:col-start-auto">
          {role.focus}
        </span>
        <span className="col-span-4 col-start-9 flex items-center justify-end gap-4 sm:col-span-3">
          <StatusLabel label={role.status} tone={statusTone(role.status)} />
          {!closed && role.status === "OPEN" && (
            <Link
              to="/connect?path=team"
              aria-label={`Apply — ${role.name}`}
              className="lbl-xs hidden text-faint transition-colors duration-200 hover:text-acc md:inline"
            >
              APPLY →
            </Link>
          )}
        </span>
      </div>
    </Reveal>
  );
}

/* ---------------------------------- ticker --------------------------------- */

export function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker overflow-hidden border-y border-linec bg-bg2/40 py-3" aria-hidden="true">
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center whitespace-nowrap font-mono text-[11px] tracking-[0.18em] text-mut"
          >
            <span className="px-5">{item}</span>
            <span className="text-acc">///</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ stage timeline ------------------------------ */

export function StageTimeline({ current }: { current: number }) {
  return (
    <ol>
      {STAGES.map((stage, i) => {
        const state = i < current ? "past" : i === current ? "now" : "next";
        return (
          <li
            key={stage}
            className="flex items-center gap-3 border-b border-line2 py-2.5 last:border-0"
          >
            <span
              className={`h-2 w-2 flex-none ${
                state === "past"
                  ? "bg-faint"
                  : state === "now"
                    ? "animate-pulse bg-acc"
                    : "border border-linec"
              }`}
              aria-hidden="true"
            />
            <span
              className={`lbl ${
                state === "now" ? "text-acc" : state === "past" ? "text-mut" : "text-faint"
              }`}
            >
              {stage}
            </span>
            {state === "now" && <span className="lbl-xs ml-auto text-acc">◂ CURRENT</span>}
          </li>
        );
      })}
    </ol>
  );
}
