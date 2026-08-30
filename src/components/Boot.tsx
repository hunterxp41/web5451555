import React, { useEffect, useRef, useState } from "react";
import { Scramble } from "./motion";

const SEGMENTS = 22;

/**
 * First-load boot sequence. Short (~1.3s), skippable on click,
 * never shown again within the session, skipped entirely for
 * reduced-motion users (handled by the parent).
 */
export default function Boot({ onDone }: { onDone: () => void }) {
  const [prog, setProg] = useState(0);
  const [exiting, setExiting] = useState(false);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const iv = setInterval(() => {
      setProg((p) => {
        const next = Math.min(100, p + 6 + Math.random() * 13);
        return next;
      });
    }, 46);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (prog < 100 || doneRef.current) return;
    doneRef.current = true;
    const t1 = setTimeout(() => setExiting(true), 260);
    const t2 = setTimeout(() => onDoneRef.current(), 620);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [prog]);

  const skip = () => {
    setProg(100);
  };

  const filled = Math.round((prog / 100) * SEGMENTS);
  const bar = "█".repeat(filled) + "░".repeat(SEGMENTS - filled);

  return (
    <div
      className={`fixed inset-0 z-[80] flex cursor-pointer items-center bg-bg transition-opacity duration-300 ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      onClick={skip}
      role="presentation"
      aria-hidden="true"
    >
      <div className="w-full px-6 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="lbl-xs text-faint">AXN — BOOT SEQUENCE</p>
          <p className="disp mt-4 text-[clamp(2.6rem,8vw,5.5rem)] text-ink">
            <Scramble text="AXERYNTECH" startOn="mount" duration={700} />
          </p>
          <div className="mt-8 max-w-md font-mono text-[12px] tracking-[0.08em] text-mut">
            <p>
              <span className="text-acc">&gt;</span> INITIALIZING EXPERIENCE
            </p>
            <p className="mt-2 text-ink">
              {bar}{" "}
              <span className="text-acc">{String(Math.floor(prog)).padStart(3, "0")}%</span>
            </p>
            <p className="mt-2">
              <span className="text-acc">&gt;</span>{" "}
              {prog >= 100 ? (
                <>
                  READY<span className="blink text-acc">_</span>
                </>
              ) : (
                "LOADING SYSTEM"
              )}
            </p>
          </div>
        </div>
      </div>
      <p className="lbl-xs absolute bottom-6 left-6 text-faint sm:left-12">CLICK TO SKIP</p>
      <p className="lbl-xs absolute bottom-6 right-6 text-faint sm:right-12">v0.1 — EARLY BUILD</p>
    </div>
  );
}
