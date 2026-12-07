import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Lumen Labs collects, uses, and protects data — including commitments on AI training, retention, and international transfers.",
  alternates: { canonical: "/privacy" },
};

const sections: LegalSection[] = [
  {
    title: "Who we are",
    paragraphs: [
      "Lumen is operated by Lumen Labs, Inc., a Delaware corporation with offices in San Francisco and Amsterdam. In this policy, “Lumen,” “we,” “us,” and “our” refer to Lumen Labs, Inc. “You” refers to the person or organization using our website and services.",
      "If you are a customer of one of our business customers, that organization is the controller of your data and we act as its processor. Please contact them first for requests about your personal information.",
    ],
  },
  {
    title: "What we collect",
    paragraphs: [
      "We collect three categories of information, and we try to collect as little as possible.",
    ],
    items: [
      "Account information: your name, work email, company, role, and billing details when you create a workspace or talk to sales.",
      "Customer content: the conversations, tickets, reviews, call transcripts, and metadata you connect to Lumen. This content belongs to you.",
      "Usage and device data: pages viewed, features used, approximate location derived from IP, browser type, and diagnostic logs used to keep the service reliable and secure.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use account information to provide the service, respond to requests, process payments, and send operational messages. We use customer content only to deliver the features you request — search, analysis, summaries, and alerts. We use usage data in aggregate to understand reliability, prioritize improvements, and prevent abuse.",
      "We do not sell personal information. We do not use your customer content to train shared or third-party AI models. We do not use it for advertising.",
    ],
  },
  {
    title: "Legal bases for processing",
    paragraphs: [
      "Where the GDPR or similar law applies, we process personal data on the following bases: performance of a contract (providing the service you signed up for), legitimate interests (security, product improvement, and business operations, balanced against your rights), consent (marketing communications and optional cookies), and legal obligation (tax, accounting, and lawful requests).",
    ],
  },
  {
    title: "AI and model training",
    paragraphs: [
      "Lumen uses machine learning models to analyze customer conversations. Models that process your content run within your isolated workspace. Prompts and retrieved passages are not retained by third-party model providers for training, and our commercial agreements prohibit it.",
      "We may fine-tune workspace-specific classifiers on your data at your request. Those classifiers are scoped to your workspace, are not shared with other customers, and are deleted when your workspace is deleted.",
    ],
  },
  {
    title: "Sharing and subprocessors",
    paragraphs: [
      "We share information with vendors who help us run the service: cloud hosting, model inference, payments, email delivery, and support tooling. Each is bound by a data processing agreement with confidentiality, security, and deletion obligations at least as strict as this policy.",
      "A current list of subprocessors is available to customers on request. We provide notice before adding a subprocessor that processes customer content. We may also disclose information when required by law, after assessing the request and, where permitted, notifying you.",
    ],
  },
  {
    title: "Retention",
    paragraphs: [
      "Customer content is retained according to your plan and workspace settings, from 30 days to three years. When you delete a conversation, it is removed from active systems within 24 hours and from encrypted backups within 30 days. Account and billing records are retained for as long as required by law.",
      "After a workspace is deleted, customer content is purged from production systems within 30 days. Encrypted backups rotate out within 90 days.",
    ],
  },
  {
    title: "Security",
    paragraphs: [
      "We encrypt data in transit with TLS 1.2 or higher and at rest with AES-256. Workspaces are logically isolated, access is role-based and logged, and production access requires hardware-backed multi-factor authentication. We are SOC 2 Type II certified and test our controls through independent audits and regular penetration testing.",
      "No system is perfectly secure. If we become aware of a breach affecting your data, we will notify you without undue delay and in accordance with applicable law.",
    ],
  },
  {
    title: "International transfers",
    paragraphs: [
      "We offer data residency in the United States and the European Union. Where data is transferred outside its region, we rely on the EU Standard Contractual Clauses and the UK Addendum, together with supplementary technical measures such as encryption and key isolation.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "Depending on your location, you may have the right to access, correct, delete, export, or restrict the processing of your personal information, and to object to certain processing. You can exercise most of these rights directly from workspace settings or by emailing privacy@lumen.so. We will respond within 30 days.",
      "You may also lodge a complaint with your local supervisory authority. We would appreciate the chance to resolve it first.",
    ],
  },
  {
    title: "Cookies and analytics",
    paragraphs: [
      "Our marketing site uses a small number of first-party cookies and privacy-preserving analytics to understand which pages are useful. We do not use cross-site advertising trackers. You can block cookies in your browser without losing access to the site.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We will post any material changes to this policy on this page and, for workspace owners, notify you by email at least 30 days before they take effect. Continued use after the effective date constitutes acceptance.",
      "For privacy questions, contact privacy@lumen.so or write to Lumen Labs, Inc., Attn: Privacy, 548 Market Street, San Francisco, CA 94104, USA.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="1 November 2026"
      intro="This policy explains what Lumen collects, how we use it, and the choices you have. It applies to our website, product, and any conversation you have with our team. We wrote it to be read, not to be survived."
      sections={sections}
    />
  );
}
