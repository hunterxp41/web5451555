import React, { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "../lib/router";
import { CONTACT_EMAIL, CONTACT_PATHS } from "../lib/data";
import { Reveal, Scramble } from "../components/motion";
import { SectionHeader, ArrowIcon } from "../components/ui";

/*
 * Contact flow (static-hosting adaptation):
 *   Browser → FormSubmit relay (server-side form processor) → axeryntech@gmail.com
 * The relay endpoint never exposes credentials to the client; the visitor's
 * email becomes the Reply-To. Guards implemented here: strict validation,
 * length limits, honeypot field, and a client-side submission rate limit.
 * A future Next.js route handler can swap the relay without UI changes.
 */

const RELAY = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RL_KEY = "axn-contact-rl";
const RL_MAX = 3;
const RL_WINDOW_MS = 10 * 60 * 1000;

type SendState = "idle" | "sending" | "sent" | "error" | "limited";
type Errors = Partial<Record<"name" | "email" | "reason" | "message", string>>;

function rateLimited(): boolean {
  try {
    const raw = localStorage.getItem(RL_KEY);
    const stamps: number[] = raw ? JSON.parse(raw) : [];
    const recent = stamps.filter((t) => Date.now() - t < RL_WINDOW_MS);
    return recent.length >= RL_MAX;
  } catch {
    return false;
  }
}

function recordSend() {
  try {
    const raw = localStorage.getItem(RL_KEY);
    const stamps: number[] = raw ? JSON.parse(raw) : [];
    const recent = stamps.filter((t) => Date.now() - t < RL_WINDOW_MS);
    recent.push(Date.now());
    localStorage.setItem(RL_KEY, JSON.stringify(recent));
  } catch {
    /* storage unavailable — proceed without persistence */
  }
}

export default function Connect() {
  const { query } = useRouter();
  const preset = query.get("path");
  const presetReason =
    CONTACT_PATHS.find((p) => p.id === preset)?.reason ?? "";

  const [reason, setReason] = useState(presetReason);
  const [state, setState] = useState<SendState>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (presetReason) setReason(presetReason);
  }, [presetReason]);

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const r = String(fd.get("reason") ?? "");
    const message = String(fd.get("message") ?? "").trim();

    if (name.length < 2 || name.length > 80) e.name = "NAME REQUIRED — 2–80 CHARS";
    if (!EMAIL_RE.test(email) || email.length > 254) e.email = "VALID EMAIL REQUIRED";
    if (!r) e.reason = "SELECT A REASON";
    if (message.length < 10 || message.length > 2000)
      e.message = "MESSAGE REQUIRED — 10–2000 CHARS";
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (state === "sending") return;

    const form = ev.currentTarget;
    const fd = new FormData(form);

    // honeypot — silently discard bot fills
    if (String(fd.get("_honey") ?? "") !== "") {
      setState("sent");
      form.reset();
      return;
    }

    const errs = validate(fd);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (rateLimited()) {
      setState("limited");
      return;
    }

    setState("sending");
    fd.append("_subject", `[AXERYNTECH] New contact — ${fd.get("reason")}`);
    fd.append("_template", "table");
    fd.append("_captcha", "false");

    try {
      const res = await fetch(RELAY, {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("relay failed");
      recordSend();
      setState("sent");
      form.reset();
      setReason("");
    } catch {
      setState("error");
    }
  };

  const reset = () => {
    setState("idle");
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-32 sm:px-10">
      <SectionHeader
        index="06"
        kicker="CONNECT"
        title="LET'S CONNECT."
        sub="Three paths, one inbox. Pick a reason, write like a human."
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        {/* paths */}
        <div className="lg:col-span-5">
          <Reveal>
            <p className="lbl text-faint">SELECT A PATH</p>
          </Reveal>
          <div className="mt-5" role="group" aria-label="Contact reason">
            {CONTACT_PATHS.map((p, i) => {
              const active = reason === p.reason;
              return (
                <Reveal key={p.id} delay={i * 70}>
                  <button
                    type="button"
                    onClick={() => {
                      setReason(p.reason);
                      setState("idle");
                    }}
                    aria-pressed={active}
                    data-cursor="SELECT"
                    className={`group relative flex w-full items-center justify-between gap-4 border-t border-linec px-2 py-6 text-left transition-colors duration-300 sm:px-4 ${
                      active ? "bg-panel" : "hover:bg-panel"
                    }`}
                  >
                    <span
                      className={`absolute bottom-0 left-0 top-0 w-[2px] bg-acc transition-transform duration-300 ${
                        active ? "scale-y-100" : "scale-y-0"
                      } origin-top`}
                      aria-hidden="true"
                    />
                    <span>
                      <span
                        className={`disp-2 block text-xl transition-colors sm:text-2xl ${
                          active ? "text-acc" : "text-ink"
                        }`}
                      >
                        {p.label}
                      </span>
                      <span className="mt-1 block text-[14px] text-mut">{p.line}</span>
                    </span>
                    <span
                      className={`flex h-5 w-5 flex-none items-center justify-center border transition-colors ${
                        active ? "border-acc" : "border-linec group-hover:border-mut"
                      }`}
                      aria-hidden="true"
                    >
                      {active && <span className="h-2.5 w-2.5 bg-acc" />}
                    </span>
                  </button>
                </Reveal>
              );
            })}
            <div className="border-t border-linec" />
          </div>

          <Reveal delay={260} className="mt-10">
            <p className="lbl text-faint">GENERAL INQUIRIES</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 inline-block font-mono text-[15px] tracking-[0.04em] text-acc transition-opacity hover:opacity-80"
            >
              {CONTACT_EMAIL}
            </a>
          </Reveal>

          <Reveal delay={320} className="mt-10">
            <div className="border border-line2 bg-bg2/50 p-5 font-mono text-[11px] leading-[1.9] tracking-[0.04em] text-faint">
              <p>
                <span className="text-acc">&gt;</span> RELAY: FORMSUBMIT →{" "}
                <span className="text-mut">{CONTACT_EMAIL}</span>
              </p>
              <p>
                <span className="text-acc">&gt;</span> REPLY-TO: SET TO YOUR ADDRESS
              </p>
              <p>
                <span className="text-acc">&gt;</span> LIMIT: {RL_MAX} SENDS / 10 MIN
              </p>
              <p>
                <span className="text-acc">&gt;</span> KEYS: NEVER SHIPPED TO THE BROWSER
              </p>
            </div>
          </Reveal>
        </div>

        {/* form */}
        <div className="lg:col-span-7">
          <Reveal delay={160}>
            <div className="corners border border-linec bg-panel/60 p-6 sm:p-9">
              <p className="lbl-xs flex items-center justify-between text-faint">
                TRANSMISSION FORM
                <span className={state === "sending" ? "text-amber" : "text-acc"}>
                  {state === "sending" ? "BUSY" : "IDLE"}
                </span>
              </p>

              {state === "sent" ? (
                <div className="mt-8 border border-acc/30 bg-acc/[0.04] p-6">
                  <p className="font-mono text-[13px] tracking-[0.06em] text-acc">
                    <Scramble text="> MESSAGE LOGGED" startOn="mount" duration={500} />
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-mut">
                    Relayed to {CONTACT_EMAIL}. When we reply, it lands in your inbox —
                    nothing is stored on this site.
                  </p>
                  <button type="button" onClick={reset} className="btn mt-6" data-cursor="+">
                    SEND ANOTHER
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-8">
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cf-name" className="flabel">
                        NAME
                      </label>
                      <input
                        id="cf-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        placeholder="Ada Lovelace"
                        className="field"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "cf-name-err" : undefined}
                      />
                      {errors.name && (
                        <p id="cf-name-err" className="ferr" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="cf-email" className="flabel">
                        EMAIL
                      </label>
                      <input
                        id="cf-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        placeholder="you@domain.dev"
                        className="field"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "cf-email-err" : undefined}
                      />
                      {errors.email && (
                        <p id="cf-email-err" className="ferr" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-7">
                    <label htmlFor="cf-reason" className="flabel">
                      REASON
                    </label>
                    <div className="relative">
                      <select
                        id="cf-reason"
                        name="reason"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="field"
                        aria-invalid={!!errors.reason}
                        aria-describedby={errors.reason ? "cf-reason-err" : undefined}
                      >
                        <option value="" className="bg-panel">
                          — SELECT —
                        </option>
                        {CONTACT_PATHS.map((p) => (
                          <option key={p.id} value={p.reason} className="bg-panel">
                            {p.reason.toUpperCase()}
                          </option>
                        ))}
                      </select>
                      <svg
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-mut"
                        width="10"
                        height="7"
                        viewBox="0 0 10 7"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    </div>
                    {errors.reason && (
                      <p id="cf-reason-err" className="ferr" role="alert">
                        {errors.reason}
                      </p>
                    )}
                  </div>

                  {/* honeypot — hidden from humans */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="cf-honey">LEAVE THIS EMPTY</label>
                    <input
                      id="cf-honey"
                      name="_honey"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="mt-7">
                    <label htmlFor="cf-message" className="flabel">
                      MESSAGE
                    </label>
                    <textarea
                      id="cf-message"
                      name="message"
                      rows={5}
                      maxLength={2000}
                      placeholder="What are you building, or what do you want to build with us?"
                      className="field resize-none"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "cf-message-err" : undefined}
                    />
                    {errors.message && (
                      <p id="cf-message-err" className="ferr" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {state === "error" && (
                    <div className="mt-6 border border-errc/40 bg-errc/[0.05] p-4" role="alert">
                      <p className="font-mono text-[12px] tracking-[0.06em] text-errc">
                        &gt; TRANSMISSION FAILED — RELAY UNREACHABLE
                      </p>
                      <p className="mt-2 text-[14px] text-mut">
                        Email directly instead:{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-acc hover:opacity-80">
                          {CONTACT_EMAIL}
                        </a>
                      </p>
                    </div>
                  )}
                  {state === "limited" && (
                    <div className="mt-6 border border-amber/40 bg-amber/[0.05] p-4" role="alert">
                      <p className="font-mono text-[12px] tracking-[0.06em] text-amber">
                        &gt; RATE LIMIT — TOO MANY ATTEMPTS
                      </p>
                      <p className="mt-2 text-[14px] text-mut">
                        Wait a few minutes, or email{" "}
                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-acc hover:opacity-80">
                          {CONTACT_EMAIL}
                        </a>{" "}
                        directly.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={state === "sending"}
                    className="btn btn-solid mt-8 w-full justify-center disabled:cursor-wait disabled:opacity-70"
                    data-cursor="SEND"
                  >
                    {state === "sending" ? (
                      <>
                        TRANSMITTING<span className="blink">_</span>
                      </>
                    ) : (
                      <>
                        SEND <ArrowIcon />
                      </>
                    )}
                  </button>

                  <p className="lbl-xs mt-4 text-center text-faint">
                    VALIDATED — RATE-LIMITED — NO SPAM, NO LISTS
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
