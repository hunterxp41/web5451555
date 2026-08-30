import React, { useEffect, useRef, useState, type ReactNode } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { PRODUCTS } from "./lib/data";
import { useReducedMotion, Scramble } from "./components/motion";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";
import Boot from "./components/Boot";
import Home from "./pages/Home";
import { ProductsIndex, ProductDetail } from "./pages/Products";
import Research from "./pages/Research";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Founder from "./pages/Founder";
import Connect from "./pages/Connect";
import NotFound from "./pages/NotFound";

const TITLES: Record<string, string> = {
  "/": "AxerynTech — Built, not announced.",
  "/products": "Products — AxerynTech",
  "/products/axerynadapt": "AxerynAdapt — API Change & Migration | AxerynTech",
  "/products/finivr": "Finivr — Financial Tools for Digital Workers | AxerynTech",
  "/research": "Research — DTaaS | AxerynTech",
  "/services": "Software Services — AxerynTech",
  "/team": "Build With Us — AxerynTech",
  "/founder": "Amirhossein Padkan — Founder | AxerynTech",
  "/connect": "Connect — AxerynTech",
};

const DESCRIPTIONS: Record<string, string> = {
  "/": "AxerynTech is an early-stage technology company building software products, specialized services, and selected experiments.",
  "/products": "AxerynAdapt and Finivr — a small portfolio of software products in development.",
  "/products/axerynadapt":
    "AxerynAdapt detects external API changes and helps developers adapt their code. Currently in development.",
  "/products/finivr": "Finivr — financial tools for digital workers. Currently in development.",
  "/research": "DTaaS — Digital Twin as a Service. Exploring digital twins for data center environments.",
  "/services":
    "Selected software projects across backend, web, automation and AI. APIs, dashboards, workflows, intelligent features.",
  "/team": "We're building the first generation of AxerynTech and looking for people who want to build with it.",
  "/founder":
    "Amirhossein Padkan founded AxerynTech to build a technology company around software products, experimentation, and long-term thinking.",
  "/connect": "Join the team, start a project, or say hello. One inbox: axeryntech@gmail.com.",
};

type Phase = "idle" | "cover" | "reveal";

function RouteOverlay({ phase, target }: { phase: Phase; target: string }) {
  const pos =
    phase === "idle"
      ? "translate-y-full transition-none"
      : phase === "cover"
        ? "translate-y-0"
        : "-translate-y-full";
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden="true">
      <div
        className={`absolute inset-0 flex items-center bg-bg2 transition-transform duration-[280ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${pos}`}
      >
        <div className="w-full px-6 sm:px-12">
          <div className="mx-auto max-w-[1440px]">
            <p className="lbl-xs text-faint">
              <span className="text-acc">&gt;</span> ROUTING
            </p>
            <p className="disp mt-3 text-[clamp(1.8rem,5vw,3.4rem)] text-ink">
              <Scramble key={target} text={target.toUpperCase()} startOn="mount" duration={380} />
            </p>
            <div className="relative mt-5 h-px w-full max-w-md bg-linec">
              <span
                className={`absolute inset-y-0 left-0 bg-acc transition-all duration-[280ms] ${
                  phase === "idle" ? "w-0" : "w-full"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Shell() {
  const { path } = useRouter();
  const reduced = useReducedMotion();
  const [booted, setBooted] = useState(() => {
    try {
      return sessionStorage.getItem("axn-boot") === "1";
    } catch {
      return true;
    }
  });
  const [display, setDisplay] = useState(path);
  const displayRef = useRef(path);
  const [phase, setPhase] = useState<Phase>("idle");

  /* route transition: cover → swap → reveal */
  useEffect(() => {
    if (path === displayRef.current) return;
    if (reduced) {
      displayRef.current = path;
      setDisplay(path);
      window.scrollTo(0, 0);
      return;
    }
    setPhase("cover");
    const t1 = window.setTimeout(() => {
      displayRef.current = path;
      setDisplay(path);
      window.scrollTo(0, 0);
      setPhase("reveal");
    }, 280);
    const t2 = window.setTimeout(() => setPhase("idle"), 580);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [path, reduced]);

  /* document metadata */
  useEffect(() => {
    document.title = TITLES[display] ?? "404 — Route Not Found | AxerynTech";
    const desc =
      DESCRIPTIONS[display] ?? "The route you requested does not resolve. AxerynTech.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", desc);
    document.documentElement.style.colorScheme = "dark";
  }, [display]);

  const onBootDone = () => {
    try {
      sessionStorage.setItem("axn-boot", "1");
    } catch {
      /* non-fatal */
    }
    setBooted(true);
  };

  let page: ReactNode;
  if (display === "/") page = <Home />;
  else if (display === "/products") page = <ProductsIndex />;
  else if (display.startsWith("/products/")) {
    const slug = display.slice("/products/".length);
    page = PRODUCTS.some((p) => p.slug === slug) ? (
      <ProductDetail slug={slug} />
    ) : (
      <NotFound />
    );
  } else if (display === "/research") page = <Research />;
  else if (display === "/services") page = <Services />;
  else if (display === "/team") page = <Team />;
  else if (display === "/founder") page = <Founder />;
  else if (display === "/connect") page = <Connect />;
  else page = <NotFound />;

  const showBoot = !booted && !reduced;

  return (
    <div className="relative min-h-screen">
      {/* ambient layers */}
      <div className="layer-grid" aria-hidden="true" />
      <div className="layer-glow" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />
      <div className="layer-noise" aria-hidden="true" />

      <Cursor />
      {showBoot && <Boot onDone={onBootDone} />}
      <RouteOverlay phase={phase} target={path} />

      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          const m = document.getElementById("main");
          m?.focus();
          m?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-acc focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-widest focus:text-bg"
      >
        SKIP TO CONTENT
      </a>

      <Nav />

      <main
        id="main"
        tabIndex={-1}
        className={`relative z-10 outline-none transition-opacity duration-200 ${
          phase === "cover" ? "opacity-0" : "opacity-100"
        }`}
      >
        {page}
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
