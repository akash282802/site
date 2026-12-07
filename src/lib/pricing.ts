export type RolloutStage = {
  name: string;
  stage: string;
  tagline: string;
  status: string;
  badge?: string;
  cta: string;
  href: string;
  features: string[];
  footerNote: string;
  highlighted?: boolean;
};

export const stages: RolloutStage[] = [
  {
    name: "Prototype",
    stage: "Now",
    tagline:
      "The academic build: fictional data, ten Patna-area wards, and a complete intake-to-ticket workflow.",
    status: "In evaluation",
    cta: "See the prototype",
    href: "/#platform",
    footerNote: "No paid plan · Academic use only",
    features: [
      "Text, photo, voice, GPS, and WhatsApp intake",
      "Hindi, Hinglish, and English",
      "Explainable category and 1–3 severity",
      "70 m / 7-day duplicate consolidation",
      "Department assignment with SLA hours",
      "Citizen tracking and officer dashboard",
    ],
  },
  {
    name: "Ward pilot",
    stage: "Next",
    tagline:
      "A supervised pilot with one municipal ward, real reference data, and a small group of officers.",
    status: "Proposed",
    badge: "Proposed path",
    cta: "Discuss a pilot",
    href: "/contact",
    footerNote: "Requires a municipal partner",
    highlighted: true,
    features: [
      "Ward-level category and department mapping",
      "Officer accounts with scoped permissions",
      "Local language review with ward staff",
      "Duplicate threshold tuning on real reports",
      "SLA policy configuration and breach alerts",
      "Weekly accuracy and workflow review",
    ],
  },
  {
    name: "City rollout",
    stage: "Later",
    tagline:
      "A multi-ward deployment with the authentication, privacy, and integration work a public service needs.",
    status: "Out of current scope",
    cta: "Read the limits",
    href: "/#evaluation",
    footerNote: "Not claimed by this prototype",
    features: [
      "Production authentication and rate limiting",
      "Live municipal system integration",
      "Accessibility and privacy review",
      "Regional language packs beyond the current three",
      "Operational dashboards for department heads",
      "Independent evaluation and public reporting",
    ],
  },
];

export type ComparisonRow = {
  label: string;
  prototype: string | boolean;
  pilot: string | boolean;
  city: string | boolean;
};

export type ComparisonGroup = {
  title: string;
  rows: ComparisonRow[];
};

export const comparison: ComparisonGroup[] = [
  {
    title: "Intake & triage",
    rows: [
      { label: "Wards covered", prototype: "10 (fictional)", pilot: "1 real ward", city: "All city wards" },
      { label: "Languages", prototype: "Hindi · Hinglish · English", pilot: "Same, reviewed locally", city: "Regional packs" },
      { label: "Input modes", prototype: "Text · photo · voice · GPS", pilot: "Same", city: "Same + live integration" },
      { label: "Complaint categories", prototype: "Configured set", pilot: "Ward-tuned set", city: "City taxonomy" },
      { label: "Severity levels", prototype: "1–3 with explanation", pilot: "1–3, reviewed", city: "Policy-aligned" },
      { label: "Spam rejection", prototype: true, pilot: true, city: true },
    ],
  },
  {
    title: "Operations",
    rows: [
      { label: "Officer accounts", prototype: "Demo roles", pilot: "Scoped accounts", city: "SSO + roles" },
      { label: "Department mapping", prototype: "Configurable", pilot: "Ward-specific", city: "City-wide" },
      { label: "SLA policies", prototype: "Configured hours", pilot: "Partner-defined", city: "Policy-aligned" },
      { label: "Duplicate window", prototype: "70 m / 7 days", pilot: "Tuned per category", city: "Tuned + audited" },
      { label: "Map and ward charts", prototype: true, pilot: true, city: true },
      { label: "Escalation workflow", prototype: "Queue view", pilot: "Named escalation", city: "Department SLAs" },
    ],
  },
  {
    title: "Evaluation & governance",
    rows: [
      { label: "Evaluation data", prototype: "285 fictional samples", pilot: "Partner-approved sample", city: "Independent audit" },
      { label: "Unseen validation", prototype: "Proposed", pilot: "Held-out set", city: "Continuous" },
      { label: "Production authentication", prototype: false, pilot: "Planned", city: true },
      { label: "Privacy review", prototype: "Project-level", pilot: "Partner review", city: "Statutory review" },
      { label: "Live government integration", prototype: false, pilot: false, city: true },
      { label: "Public impact claims", prototype: false, pilot: false, city: "Measured" },
    ],
  },
];
