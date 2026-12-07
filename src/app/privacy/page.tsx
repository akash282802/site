import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How the NagarSetu academic project handles information on this website and in the prototype, including fictional test data, contact messages, and AI processing.",
  alternates: { canonical: "/privacy" },
};

const sections: LegalSection[] = [
  {
    title: "Who we are",
    paragraphs: [
      "NagarSetu is an academic project in the Department of Information Technology at Muzaffarpur Institute of Technology, Muzaffarpur. In this policy, “NagarSetu,” “the project,” “we,” “us,” and “our” refer to the student project team and its academic guide.",
      "This policy covers this website and the demonstration prototype. It does not describe a deployed municipal service, because no such deployment exists.",
    ],
  },
  {
    title: "Scope of this policy",
    paragraphs: [
      "The website is a project showcase. The prototype is evaluated on fictional complaint data. We do not operate a public grievance portal, process real citizen complaints, or connect to live government systems.",
      "If you are looking for an official municipal grievance channel, please use the service provided by your local authority.",
    ],
  },
  {
    title: "What we collect",
    paragraphs: [
      "The contact form on this website validates input in your browser and does not send or store the message. If you choose to email us, we receive the address and content you send.",
      "We do not run advertising trackers on this site. Our hosting and infrastructure providers may process standard technical logs, such as request time, browser type, and approximate region, to keep the site available and secure.",
    ],
    items: [
      "Correspondence: your name, email address, organisation, and the content of your message.",
      "Technical logs: request metadata retained by hosting and infrastructure providers for reliability and security.",
      "No account data: the website has no user accounts, payments, or subscriptions.",
    ],
  },
  {
    title: "Fictional test data",
    paragraphs: [
      "The prototype uses fictional complaint records for development and evaluation. These records are created for testing and do not describe real people or real incidents.",
      "We do not collect real citizen complaint data during academic testing. If a future supervised pilot uses partner data, it will be governed by a separate written data processing arrangement with the partner.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use correspondence to reply to your question, arrange a walkthrough, discuss academic collaboration, or improve the project's documentation. We use technical logs to keep the site available, diagnose failures, and prevent abuse.",
      "We do not sell personal information, use it for advertising, or use contact messages to train shared models.",
    ],
  },
  {
    title: "AI and model providers",
    paragraphs: [
      "The prototype uses configurable language and vision models to interpret complaints, with a keyword-rule fallback. During academic testing, prompts and responses are based on fictional data.",
      "Where a third-party model provider is used, we configure it under the provider's terms and do not permit the provider to use project content for shared model training. Model behaviour can be wrong, and the prototype is designed to show its reasoning and accept correction.",
    ],
  },
  {
    title: "Sharing",
    paragraphs: [
      "We share information only with service providers that help us run the website and prototype — for example, hosting, model inference, and email delivery. These providers are bound by their own terms and, where applicable, data processing agreements.",
      "We may disclose information if required by law, after assessing the request and, where permitted, notifying the person concerned. We do not sell or rent personal information.",
    ],
  },
  {
    title: "Retention",
    paragraphs: [
      "Email correspondence is retained for as long as needed to handle the request and document the project's academic work. You can ask us to delete it sooner.",
      "Fictional test records and evaluation outputs are retained for the duration of the academic project and may be reset or regenerated during development. Technical logs follow the retention settings of our hosting providers.",
    ],
  },
  {
    title: "Security",
    paragraphs: [
      "We use reasonable technical and organisational measures to protect the information we hold, including access control, encrypted connections, and limited retention. No system is perfectly secure.",
      "The prototype does not yet include production officer authentication, rate limiting, or a full accessibility review. These are planned improvements before any public use, as stated in the project scope.",
    ],
  },
  {
    title: "Your rights",
    paragraphs: [
      "Depending on your location, you may have the right to access, correct, delete, or restrict the processing of your personal information, and to object to certain processing. To exercise a right, email hello@nagarsetu.in.",
      "We will respond within a reasonable period. If you are not satisfied, you may contact the appropriate supervisory authority or the institution through which the project is conducted.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "This website and prototype are not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has sent us personal information, contact us and we will delete it.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy as the project develops. Material changes will be posted on this page with a new effective date.",
      "For privacy questions, email hello@nagarsetu.in or write to the Department of Information Technology, Muzaffarpur Institute of Technology, Muzaffarpur, Bihar, India.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="1 December 2026"
      intro="This policy explains what the NagarSetu academic project collects on this website, how the prototype handles fictional test data, and the choices you have. It is written to be read, not to be survived."
      sections={sections}
    />
  );
}
