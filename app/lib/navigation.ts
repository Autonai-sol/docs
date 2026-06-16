export type DocSection = {
  id: string;
  title: string;
};

export type DocPage = {
  slug: string;
  title: string;
  navLabel: string;
  description: string;
  sections: DocSection[];
  group?: "guide";
};

export const APP_URL = "https://www.autonaisol.xyz";

export const DOC_PAGES: DocPage[] = [
  {
    slug: "/",
    title: "What is Auton?",
    navLabel: "What is Auton?",
    description:
      "Auton is the derivatives layer for decentralized compute — hedge volatility, guarantee capacity, earn yield.",
    sections: [
      { id: "how-it-works", title: "How it works" },
      { id: "two-tiers", title: "Two tiers" },
      { id: "credits-and-auto", title: "Credits and the $AUTO token" },
      { id: "the-stack", title: "The stack" },
      { id: "why", title: "Why?" },
    ],
  },
  {
    slug: "/why-auton-matters",
    title: "Why Auton matters",
    navLabel: "Why Auton matters",
    description:
      "Spot compute pricing is volatile. Auton brings forward contracts and capacity commitments on-chain.",
    sections: [
      { id: "the-problem", title: "The problem" },
      { id: "the-solution", title: "The solution" },
      { id: "who-its-for", title: "Who it's for" },
    ],
  },
  {
    slug: "/how-it-works",
    title: "How it works",
    navLabel: "How it works",
    description: "From marketplace purchase to gateway inference in four steps.",
    sections: [
      { id: "browse", title: "Browse markets" },
      { id: "lock", title: "Lock a rate" },
      { id: "route", title: "Route inference" },
      { id: "settle", title: "Settle on-chain" },
    ],
  },
  {
    slug: "/architecture",
    title: "Architecture",
    navLabel: "Architecture",
    description: "Protocol components and how they connect.",
    sections: [
      { id: "overview", title: "Overview" },
      { id: "backend", title: "Backend API" },
      { id: "gateway", title: "Inference gateway" },
      { id: "on-chain", title: "On-chain layer" },
    ],
  },
  {
    slug: "/auto-token",
    title: "The $AUTO Token",
    navLabel: "The $AUTO Token",
    description: "Collateral, staking, and value accrual for the Auton network.",
    sections: [
      { id: "futures-collateral", title: "Futures collateral" },
      { id: "verifier-staking", title: "Verifier staking" },
      { id: "buyback-burn", title: "Buyback & burn" },
    ],
  },
  {
    slug: "/staking",
    title: "Staking",
    navLabel: "Staking",
    description: "Stake $AUTO for yield and boosted provider payouts.",
    sections: [
      { id: "self-custody", title: "Self-custody staking" },
      { id: "yield", title: "Yield" },
      { id: "boost", title: "Provider boost" },
    ],
  },
  {
    slug: "/markets",
    title: "Markets",
    navLabel: "Markets",
    description: "Forward contracts and capacity commitments on the Auton marketplace.",
    sections: [
      { id: "futures", title: "Futures" },
      { id: "capacity", title: "Capacity" },
      { id: "purchase", title: "Purchasing" },
    ],
  },
  {
    slug: "/gateway",
    title: "Gateway",
    navLabel: "Gateway",
    description: "OpenAI-compatible proxy for locked-rate inference.",
    sections: [
      { id: "compatibility", title: "Compatibility" },
      { id: "auth", title: "Authentication" },
      { id: "billing", title: "Billing" },
    ],
  },
  {
    slug: "/agents",
    title: "For Agents",
    navLabel: "For Agents",
    description:
      "Connect AI agents, bots, and automations to Auton via the OpenAI-compatible gateway.",
    sections: [
      { id: "quick-start", title: "Quick start" },
      { id: "base-url", title: "Base URL" },
      { id: "curl", title: "curl" },
      { id: "openai-sdk", title: "OpenAI SDK" },
      { id: "streaming", title: "Streaming" },
      { id: "supported-models", title: "Supported models" },
      { id: "agent-frameworks", title: "Agent frameworks" },
      { id: "errors", title: "Error responses" },
      { id: "env-vars", title: "Environment variables" },
      { id: "billing-agents", title: "Billing for agents" },
      { id: "health", title: "Health checks" },
    ],
  },
  {
    slug: "/api",
    title: "API",
    navLabel: "API",
    description: "REST endpoints for auth, dashboard, staking, and gateway access.",
    sections: [
      { id: "auth", title: "Auth" },
      { id: "dashboard", title: "Dashboard" },
      { id: "staking-api", title: "Staking" },
      { id: "gateway-api", title: "Gateway" },
    ],
  },
  {
    slug: "/user-guide",
    title: "User Guide",
    navLabel: "User Guide",
    description: "Get started as a compute consumer on Auton.",
    group: "guide",
    sections: [
      { id: "connect", title: "Connect wallet" },
      { id: "buy", title: "Buy forward balance" },
      { id: "api-key", title: "Create an API key" },
      { id: "infer", title: "Run inference" },
    ],
  },
  {
    slug: "/provider-guide",
    title: "Provider Guide",
    navLabel: "Provider Guide",
    description: "Supply compute, stake $AUTO, and earn USDC settlements.",
    group: "guide",
    sections: [
      { id: "register", title: "Register capacity" },
      { id: "stake-sla", title: "Stake for SLA" },
      { id: "earn", title: "Earn settlements" },
    ],
  },
];

export function getDocPage(slug: string) {
  return DOC_PAGES.find((page) => page.slug === slug);
}

export function getAdjacentPages(slug: string) {
  const index = DOC_PAGES.findIndex((page) => page.slug === slug);
  return {
    prev: index > 0 ? DOC_PAGES[index - 1] : undefined,
    next: index < DOC_PAGES.length - 1 ? DOC_PAGES[index + 1] : undefined,
  };
}

export const MAIN_NAV = DOC_PAGES.filter((page) => !page.group);
export const GUIDE_NAV = DOC_PAGES.filter((page) => page.group === "guide");
