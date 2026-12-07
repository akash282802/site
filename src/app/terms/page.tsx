import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern use of the NagarSetu website and academic prototype, including its limits, acceptable use, test data, and intellectual property.",
  alternates: { canonical: "/terms" },
};

const sections: LegalSection[] = [
  {
    title: "Agreement",
    paragraphs: [
      "These terms govern your use of the NagarSetu website and demonstration prototype. By using the site, you accept these terms. If you do not agree, please stop using the site.",
      "NagarSetu is an academic project in the Department of Information Technology at Muzaffarpur Institute of Technology. It is not a company, a municipal authority, or a commercial service.",
    ],
  },
  {
    title: "Academic prototype",
    paragraphs: [
      "The prototype demonstrates a workflow on fictional data. It does not connect to live government systems, accept real citizen complaints for official action, guarantee a physical repair, or dispatch emergency services.",
      "Features, interfaces, and data may change without notice. The prototype may be unavailable during development, evaluation, or maintenance.",
    ],
  },
  {
    title: "No emergency use",
    paragraphs: [
      "Do not use this website or prototype to report an emergency, a crime in progress, a public health hazard, or any situation that requires immediate action. Contact the appropriate local emergency service or municipal authority instead.",
    ],
  },
  {
    title: "Acceptable use",
    paragraphs: [
      "You agree not to use the site to break the law, infringe rights, distribute malware, attempt unauthorized access, probe our security without written permission, or place unreasonable load on the service.",
    ],
    items: [
      "Do not submit sensitive personal information through the demo contact form.",
      "Do not attempt to reverse engineer or copy the prototype except as permitted by law.",
      "Do not misrepresent the prototype as an official municipal service.",
      "Do not use the site to harass, threaten, or impersonate another person.",
    ],
  },
  {
    title: "Test data and submissions",
    paragraphs: [
      "The prototype uses fictional complaint records. Do not submit real personal data, health information, or confidential municipal records through the demonstration interface.",
      "The contact form on this website is a client-side demonstration and does not transmit or store your message. To reach the project team reliably, use the email address listed on the contact page.",
    ],
  },
  {
    title: "Intellectual property",
    paragraphs: [
      "The project team and its institution retain rights in the prototype, including its software, designs, documentation, and written content. These terms do not grant you ownership of the project or a licence to reuse it commercially.",
      "You may quote or link to public project material with attribution. Feedback you voluntarily provide may be used to improve the project without obligation to you.",
    ],
  },
  {
    title: "Third-party services",
    paragraphs: [
      "The prototype may rely on third-party services for hosting, model inference, maps, messaging, or storage. Your use of those services is governed by their terms, and we are not responsible for their availability, security, or data practices.",
      "Voice and WhatsApp features depend on external services and network access. They may be unavailable in a demonstration environment.",
    ],
  },
  {
    title: "Privacy",
    paragraphs: [
      "Our Privacy Policy explains how the project handles information on this website and in the prototype. It is part of these terms.",
    ],
  },
  {
    title: "Disclaimers",
    paragraphs: [
      "The website and prototype are provided “as is” and “as available,” without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.",
      "AI-assisted classification, severity, duplicate matching, and SLA calculations can be wrong. The prototype is a research artefact, not a substitute for professional judgement, municipal process, or emergency response.",
    ],
  },
  {
    title: "Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, the project team and its institution will not be liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, or data, arising from your use of the site or prototype.",
      "Nothing in these terms limits liability that cannot be limited by applicable law.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms as the project develops. Material changes will be posted on this page with a new effective date. Continued use after a change constitutes acceptance.",
      "Questions? Email hello@nagarsetu.in or write to the Department of Information Technology, Muzaffarpur Institute of Technology, Muzaffarpur, Bihar, India.",
    ],
  },
  {
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Subject to any mandatory provisions, the courts at Muzaffarpur, Bihar will have jurisdiction over disputes arising from the use of this website or prototype.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="1 December 2026"
      intro="These terms govern your use of the NagarSetu website and academic prototype. They are clear about what the project is, what it is not, and what we expect from each other."
      sections={sections}
    />
  );
}
