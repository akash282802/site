export type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  annual: number | null;
  priceNote: string;
  badge?: string;
  cta: string;
  href: string;
  features: string[];
  footerNote: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For small teams getting their first real signal.",
    monthly: 0,
    annual: 0,
    priceNote: "Free forever",
    cta: "Start for free",
    href: "/contact",
    footerNote: "No credit card required",
    features: [
      "1,000 conversations / month",
      "3 seats",
      "2 data sources",
      "90-day history",
      "Community support",
    ],
  },
  {
    name: "Team",
    tagline: "For product and support teams who ship weekly.",
    monthly: 249,
    annual: 199,
    priceNote: "per workspace / month",
    badge: "Most popular",
    cta: "Start free trial",
    href: "/contact",
    footerNote: "14-day free trial",
    highlighted: true,
    features: [
      "10,000 conversations / month",
      "15 seats included",
      "25+ native integrations",
      "Ask Lumen + saved answers",
      "Slack and email alerts",
      "12-month history",
    ],
  },
  {
    name: "Scale",
    tagline: "For companies running customer insight at scale.",
    monthly: 749,
    annual: 599,
    priceNote: "per workspace / month",
    cta: "Start free trial",
    href: "/contact",
    footerNote: "Custom terms available",
    features: [
      "50,000 conversations / month",
      "Unlimited seats",
      "Custom themes and forecasting",
      "SSO / SAML + SCIM",
      "3-year history",
      "Dedicated success manager",
    ],
  },
];

export type ComparisonRow = {
  label: string;
  starter: string | boolean;
  team: string | boolean;
  scale: string | boolean;
};

export type ComparisonGroup = {
  title: string;
  rows: ComparisonRow[];
};

export const comparison: ComparisonGroup[] = [
  {
    title: "Analysis",
    rows: [
      { label: "Conversations / month", starter: "1,000", team: "10,000", scale: "50,000" },
      { label: "Data sources", starter: "2", team: "25+", scale: "Unlimited" },
      { label: "Ask Lumen in plain English", starter: false, team: true, scale: true },
      { label: "Custom themes & taxonomy", starter: false, team: true, scale: true },
      { label: "Forecasting & churn scoring", starter: false, team: false, scale: true },
      { label: "Custom AI models", starter: false, team: false, scale: true },
    ],
  },
  {
    title: "Collaboration",
    rows: [
      { label: "Seats included", starter: "3", team: "15", scale: "Unlimited" },
      { label: "Saved answers & share links", starter: false, team: true, scale: true },
      { label: "Slack and email alerts", starter: false, team: true, scale: true },
      { label: "Role-based permissions", starter: false, team: true, scale: true },
      { label: "Audit logs", starter: false, team: false, scale: true },
    ],
  },
  {
    title: "Security & support",
    rows: [
      { label: "SOC 2 Type II", starter: true, team: true, scale: true },
      { label: "SSO / SAML + SCIM", starter: false, team: false, scale: true },
      { label: "Data residency", starter: false, team: false, scale: true },
      { label: "History retention", starter: "90 days", team: "12 months", scale: "3 years" },
      { label: "Support", starter: "Community", team: "Email", scale: "Dedicated CSM" },
      { label: "Uptime SLA", starter: false, team: false, scale: "99.99%" },
    ],
  },
];
