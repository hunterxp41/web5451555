import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/* ------------------------------ reduced motion ----------------------------- */

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/* --------------------------------- in view --------------------------------- */

export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* -------------------------------- scramble --------------------------------- */

const GLYPHS = "█▓▒░<>/\\_-=+*#%";

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

function scrambledOf(text: string) {
  let s = "";
  for (const ch of text) s += ch === " " ? " " : randomGlyph();
  return s;
}

export function useScrambler(text: string) {
  const reduced = useReducedMotion();
  // Real text by default — the resting state is always readable.
  const [out, setOut] = useState(() => text);
  const frame = useRef(0);
  const guard = useRef<number>(0);

  const run = useCallback(
    (duration = 560) => {
      if (reduced) {
        setOut(text);
        return;
      }
      cancelAnimationFrame(frame.current);
      window.clearTimeout(guard.current);
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        if (p >= 1) {
          setOut(text);
          return;
        }
        const revealed = Math.floor(p * text.length);
        setOut(text.slice(0, revealed) + scrambledOf(text.slice(revealed)));
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
      // Failsafe: never rest on glitch glyphs.
      guard.current = window.setTimeout(() => {
        cancelAnimationFrame(frame.current);
        setOut(text);
      }, duration + 250);
    },
    [text, reduced],
  );

  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      window.clearTimeout(guard.current);
    },
    [],
  );
  return { out, run };
}

interface ScrambleProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  startOn?: "view" | "mount";
  style?: CSSProperties;
}

/**
 * Decode-style text reveal. Signature motion — used on titles & system lines.
 *
 * Contract: the real text is the default AND the resting DOM content.
 * The scramble is a transient overlay of the animation only; it is
 * guaranteed to settle back to the real text (loop completion or failsafe),
 * and is skipped entirely under prefers-reduced-motion.
 */
export function Scramble({
  text,
  className,
  delay = 0,
  duration = 620,
  startOn = "view",
  style,
}: ScrambleProps) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>(0.1);
  // Real text by default — a heading must never rest on glitch glyphs.
  const [display, setDisplay] = useState(() => text);
  const frame = useRef(0);
  const started = useRef(false);

  useEffect(() => {
    if (reduced) {
      setDisplay(text);
      return;
    }
    const shouldStart = startOn === "mount" ? true : inView;
    if (!shouldStart || started.current) return;
    started.current = true;
    let cancelled = false;
    const begin = performance.now() + delay;
    const tick = (now: number) => {
      if (cancelled) return;
      if (now < begin) {
        frame.current = requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(1, (now - begin) / duration);
      if (p >= 1) {
        setDisplay(text);
        return;
      }
      const revealed = Math.floor(p * text.length);
      setDisplay(text.slice(0, revealed) + scrambledOf(text.slice(revealed)));
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    // Failsafe: never stay scrambled past the animation window.
    const guard = window.setTimeout(() => {
      cancelled = true;
      cancelAnimationFrame(frame.current);
      setDisplay(text);
    }, delay + duration + 250);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame.current);
      window.clearTimeout(guard);
    };
  }, [inView, reduced, text, delay, duration, startOn]);

  return (
    <span ref={ref} className={className} style={style} aria-label={text}>
      {display}
    </span>
  );
}

/* --------------------------------- reveal ---------------------------------- */

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade" | "mask";
}

/** Scroll-triggered reveal. `mask` = line-mask rise for display type. */
export function Reveal({ children, className = "", delay = 0, variant = "fade" }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);
  if (variant === "mask") {
    return (
      <div ref={ref} className={`rv-mask ${inView ? "in" : ""} ${className}`}>
        <span className="rv-mask-in" style={{ transitionDelay: `${delay}ms` }}>
          {children}
        </span>
      </div>
    );
  }
  return (
    <div
      ref={ref}
      className={`rv ${inView ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
