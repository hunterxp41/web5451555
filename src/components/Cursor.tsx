import React, { useEffect, useRef, useState } from "react";

/**
 * Minimal technical cursor: an accent dot + trailing ring that expands
 * into a labeled indicator over interactive elements. Purely additive —
 * the native cursor stays, and touch devices never see it.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [on, setOn] = useState(false);
  const [label, setLabel] = useState("+");
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const pos = useRef({ x: -100, y: -100 });
  const visible = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(true);

    const setOpacity = (v: string) => {
      if (dotRef.current) dotRef.current.style.opacity = v;
      if (ringRef.current) ringRef.current.style.opacity = v;
    };

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visible.current) {
        visible.current = true;
        pos.current = { ...target.current };
        setOpacity("1");
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const el = t?.closest?.(
        "[data-cursor], a, button, select, textarea, input, [role='button']",
      ) as HTMLElement | null;
      if (el) {
        setOn(true);
        setLabel(el.getAttribute("data-cursor") ?? (el.tagName === "A" || el.tagName === "BUTTON" ? "+" : "+"));
      } else {
        setOn(false);
      }
    };

    const onLeave = () => {
      visible.current = false;
      setOpacity("0");
    };

    const ease = reduced ? 1 : 0.16;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * ease;
      pos.current.y += (target.current.y - pos.current.y) * ease;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0) translate(-50%,-50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%,-50%)`;
      }
      raf.current = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" data-on={on} aria-hidden="true">
        <span className="cursor-label">{label}</span>
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
