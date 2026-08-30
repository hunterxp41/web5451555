/* ------------------------------------------------------------------ */
/*  AxerynTech — single source of truth for site content              */
/* ------------------------------------------------------------------ */

export type ProductStatus =
  | "CONCEPT"
  | "RESEARCH"
  | "IN DEVELOPMENT"
  | "BETA"
  | "LIVE"
  | "ARCHIVED";

export const STAGES: ProductStatus[] = [
  "CONCEPT",
  "RESEARCH",
  "IN DEVELOPMENT",
  "BETA",
  "LIVE",
];

export interface Product {
  slug: string;
  name: string;
  category: string;
  title: string;
  description: string;
  status: ProductStatus;
  stageIndex: number;
  route: string;
  meta: { label: string; value: string }[];
  does: { index: string; line: string }[];
  withheld: string[];
  brief?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    slug: "axerynadapt",
    name: "AXERYNADAPT",
    category: "MICRO SAAS",
    title: "API CHANGE & MIGRATION",
    description:
      "Detect external API changes and help developers adapt their code.",
    status: "IN DEVELOPMENT",
    stageIndex: 2,
    route: "/products/axerynadapt",
    meta: [
      { label: "CATEGORY", value: "MICRO SAAS" },
      { label: "TARGET", value: "DEVELOPERS / TEAMS" },
      { label: "SURFACE", value: "EXTERNAL REST APIS" },
      { label: "ACCESS", value: "PRIVATE" },
    ],
    does: [
      { index: "A", line: "Watch the external APIs your code depends on." },
      { index: "B", line: "Flag breaking changes before they break builds." },
      { index: "C", line: "Guide the adaptation instead of guessing it." },
    ],
    withheld: [
      "ARCHITECTURE",
      "PRICING",
      "ROADMAP",
      "INTERNAL DESIGN DOCS",
    ],
  },
  {
    slug: "finivr",
    name: "FINIVR",
    category: "SAAS",
    title: "FINANCIAL TOOLS / DIGITAL WORKERS",
    description: "Financial tools for digital workers.",
    status: "IN DEVELOPMENT",
    stageIndex: 2,
    route: "/products/finivr",
    meta: [
      { label: "CATEGORY", value: "SAAS" },
      { label: "TARGET", value: "DIGITAL WORKERS" },
      { label: "ACCESS", value: "PRIVATE" },
    ],
    does: [
      { index: "A", line: "Financial tooling shaped around independent work." },
      { index: "B", line: "Scoped small. Built to be used daily." },
    ],
    withheld: ["SCOPE", "PRICING", "TIMELINE"],
    brief: true,
  },
];

export interface ResearchTrack {
  slug: string;
  name: string;
  title: string;
  description: string;
  status: ProductStatus;
  stageIndex: number;
  meta: { label: string; value: string }[];
  notes: { index: string; line: string }[];
}

export const RESEARCH: ResearchTrack[] = [
  {
    slug: "dtaas",
    name: "DTaaS",
    title: "DIGITAL TWIN AS A SERVICE",
    description: "Exploring digital twins for data center environments.",
    status: "RESEARCH",
    stageIndex: 1,
    meta: [
      { label: "TYPE", value: "RESEARCH TRACK" },
      { label: "DOMAIN", value: "DATA CENTERS" },
      { label: "HORIZON", value: "EXPLORATORY" },
    ],
    notes: [
      { index: "01", line: "Model physical infrastructure as queryable state." },
      { index: "02", line: "Simulate change before touching real hardware." },
      { index: "03", line: "Decide later whether this becomes a product." },
    ],
  },
];

export interface Service {
  index: string;
  name: string;
  items: string;
  note: string;
}

export const SERVICES: Service[] = [
  {
    index: "01",
    name: "BACKEND",
    items: "APIs / Services / Systems",
    note: "Design and build the part users never see — and always feel.",
  },
  {
    index: "02",
    name: "WEB",
    items: "Applications / Dashboards",
    note: "Interfaces that stay fast, legible and honest under load.",
  },
  {
    index: "03",
    name: "AUTOMATION",
    items: "Workflows / Integrations",
    note: "Remove the repeated work. Keep the decision points.",
  },
  {
    index: "04",
    name: "AI",
    items: "ML / LLM / Intelligent Features",
    note: "Applied models where they earn their place. Not decoration.",
  },
];

export type RoleStatus = "OPEN" | "PLANNED" | "CLOSED";

export interface Role {
  index: string;
  name: string;
  focus: string;
  status: RoleStatus;
}

export const ROLES: Role[] = [
  { index: "01", name: "BACKEND", focus: "APIs / Services / Systems", status: "OPEN" },
  { index: "02", name: "FRONTEND", focus: "Interfaces / Interaction", status: "OPEN" },
  { index: "03", name: "AI / ML", focus: "Applied models / Features", status: "PLANNED" },
  { index: "04", name: "PRODUCT", focus: "Direction / Decisions", status: "PLANNED" },
  { index: "05", name: "DESIGN", focus: "Identity / Interface", status: "PLANNED" },
  { index: "06", name: "INFRA / DEVOPS", focus: "Delivery / Reliability", status: "CLOSED" },
];

/* --------------------------------- connect -------------------------------- */

export interface ContactPath {
  id: string;
  label: string;
  line: string;
  reason: string;
}

export const CONTACT_PATHS: ContactPath[] = [
  { id: "team", label: "JOIN THE TEAM", line: "Want to build with us?", reason: "Join the team" },
  { id: "project", label: "PROJECT", line: "Have something to build?", reason: "Project" },
  { id: "general", label: "GENERAL", line: "Something else?", reason: "General" },
];

export const CONTACT_EMAIL = "axeryntech@gmail.com";
export const FOUNDER_EMAIL = "amirpadkan@gmail.com";

export const SOCIALS = {
  companyX: "https://x.com/axeryntech",
  founderLinkedIn: "https://www.linkedin.com/in/amirhossein-padkan-4036b3390",
  founderX: "https://x.com/amirpadekan",
};

/* ---------------------------------- nav ----------------------------------- */

export const NAV = [
  { index: "01", label: "PRODUCTS", to: "/products" },
  { index: "02", label: "RESEARCH", to: "/research" },
  { index: "03", label: "SERVICES", to: "/services" },
];

export const TICKER_ITEMS = [
  "AXERYNADAPT — IN DEVELOPMENT",
  "FINIVR — IN DEVELOPMENT",
  "DTaaS — RESEARCH",
  "BUILT, NOT ANNOUNCED",
  "SERVICES — SELECTED PROJECTS",
  "STATUS — EARLY-STAGE",
];

export const FOUNDER = {
  name: "Amirhossein Padkan",
  role: "FOUNDER",
  statement:
    "I started AxerynTech to build a technology company around software products, experimentation, and long-term thinking.",
  signature: "The company is early. The ambition isn't.",
  focus: [
    { label: "AXERYNADAPT", value: "IN DEVELOPMENT", tone: "dev" },
    { label: "FINIVR", value: "IN DEVELOPMENT", tone: "dev" },
    { label: "DTaaS", value: "RESEARCH", tone: "research" },
  ],
  approach: [
    "Products first, announcements second.",
    "A small portfolio, taken seriously.",
    "Decisions made for the long run.",
    "Honest about what exists and what doesn't.",
  ],
};
