import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The agreement that governs use of Lumen — subscriptions, acceptable use, customer data, intellectual property, and liability.",
  alternates: { canonical: "/terms" },
};

const sections: LegalSection[] = [
  {
    title: "Agreement",
    paragraphs: [
      "These Terms of Service form a binding agreement between Lumen Labs, Inc. (“Lumen”) and the organization or individual accessing our services (“you”). By creating a workspace, signing an order form, or using the services, you accept these terms. If you are accepting on behalf of an organization, you confirm you have authority to bind it.",
      "If you have a separately negotiated master agreement with Lumen, that agreement controls where it conflicts with these terms.",
    ],
  },
  {
    title: "Accounts and access",
    paragraphs: [
      "You are responsible for the accuracy of account information, the security of credentials, and all activity under your workspace. Invite only people you trust, use single sign-on where available, and remove access promptly when someone leaves.",
      "You must be at least 16 years old to create an account. You may not share a workspace between unrelated organizations or resell access without written permission.",
    ],
  },
  {
    title: "Subscriptions and billing",
    paragraphs: [
      "Paid plans are billed in advance on a monthly or annual basis. Annual plans renew automatically unless cancelled before the renewal date. Prices are exclusive of taxes, which we charge where required.",
      "You may upgrade at any time; we will prorate the difference. Downgrades take effect at the end of the current billing period. We will give at least 30 days' notice before changing prices, and changes apply no earlier than your next renewal.",
      "If payment fails, we will notify you and may suspend paid features after 14 days. We do not charge late fees beyond those permitted by law.",
    ],
  },
  {
    title: "Free trials and free plans",
    paragraphs: [
      "Trials run for 14 days unless stated otherwise. We may modify or end a free plan with reasonable notice. Data on a free plan may be subject to shorter retention. At the end of a trial, your workspace moves to the free plan unless you choose a paid plan.",
    ],
  },
  {
    title: "Acceptable use",
    paragraphs: [
      "You agree not to use Lumen to break the law, infringe rights, distribute malware, attempt unauthorized access, probe our security without written permission, or place unreasonable load on the service. You also agree not to use the services to make automated decisions about individuals that produce legal or similarly significant effects without appropriate human review.",
    ],
    items: [
      "Do not upload content you do not have the right to process.",
      "Do not attempt to reverse engineer or copy the service except as permitted by law.",
      "Do not use outputs to build a competing analysis product.",
      "Do not conceal your identity to evade usage limits or an account suspension.",
    ],
  },
  {
    title: "Customer data",
    paragraphs: [
      "You retain all rights to the content you connect to Lumen. You grant us a limited license to process that content solely to provide and secure the services, as described in our Privacy Policy and Data Processing Addendum.",
      "You are responsible for having a lawful basis to process the personal data you submit, including any call recordings. We process it as your processor. Our Data Processing Addendum is incorporated into these terms and is available on request.",
      "We will not access customer content except to provide support you request, to investigate abuse or security incidents, or as required by law. Access is logged and limited to authorized personnel.",
    ],
  },
  {
    title: "Data Processing Addendum",
    paragraphs: [
      "Our Data Processing Addendum (DPA) is incorporated into these terms and governs our processing of personal data on your behalf. It covers the subject matter and duration of processing, the nature and purpose of processing, the types of personal data, the categories of data subjects, and our technical and organizational measures.",
      "The DPA includes the EU Standard Contractual Clauses and the UK Addendum where applicable. Workspace owners can request a countersigned copy from legal@lumen.so, and business customers with a negotiated DPA will have that version take precedence.",
    ],
  },
  {
    title: "Intellectual property",
    paragraphs: [
      "Lumen and its licensors own the services, including software, models, designs, and documentation. These terms do not grant you any rights to our trademarks or source code. Feedback you voluntarily provide may be used to improve the services without obligation to you.",
      "You own the questions you ask and the reports you create. We own the underlying analytical methods, prompts, and system designs, regardless of the outputs they produce.",
    ],
  },
  {
    title: "Third-party services",
    paragraphs: [
      "The services integrate with third-party products. Your use of those products is governed by their terms, and we are not responsible for their availability, security, or data practices. If a third-party integration stops working, we will make reasonable efforts to restore or replace it.",
    ],
  },
  {
    title: "Confidentiality",
    paragraphs: [
      "Each party agrees to protect the other's confidential information with at least reasonable care, to use it only for the purposes of the agreement, and not to disclose it to third parties except to employees and advisors who need it and are bound by confidentiality obligations. This does not apply to information that is public, independently developed, or required to be disclosed by law.",
    ],
  },
  {
    title: "Warranties and disclaimers",
    paragraphs: [
      "We warrant that the services will materially conform to their documentation and that we will perform with reasonable skill and care. Your exclusive remedy for a breach of this warranty is re-performance or a pro-rata refund of prepaid fees.",
      "AI-generated analysis can be wrong. You are responsible for reviewing outputs before relying on them for business decisions. Except as expressly stated, the services are provided “as is,” and we disclaim all other warranties, express or implied, including merchantability, fitness for a particular purpose, and non-infringement.",
    ],
  },
  {
    title: "Limitation of liability",
    paragraphs: [
      "To the maximum extent permitted by law, neither party will be liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, or data, even if advised of the possibility.",
      "Our aggregate liability arising out of or related to the agreement is limited to the fees you paid or payable in the 12 months preceding the claim. This limitation does not apply to fraud, willful misconduct, or liabilities that cannot be limited by law.",
    ],
  },
  {
    title: "Termination",
    paragraphs: [
      "You may cancel at any time from workspace settings. We may suspend or terminate access for material breach that remains uncured 30 days after notice, or immediately for illegal activity or a threat to the security of other customers.",
      "On termination, you may export customer content for 30 days using the product's export tools. After that period, we delete it in accordance with our retention policy. Sections that by their nature should survive termination — including data protection, confidentiality, and liability — will survive.",
    ],
  },
  {
    title: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of the State of Delaware, excluding its conflict-of-law rules. The parties consent to the exclusive jurisdiction of the state and federal courts located in Delaware, except that either party may seek injunctive relief in any competent court.",
      "Before filing a claim, both parties agree to attempt to resolve the dispute in good faith for at least 30 days.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms from time to time. Material changes will be announced at least 30 days before they take effect. If you do not agree, you may cancel before the effective date.",
      "Questions? Email legal@lumen.so or write to Lumen Labs, Inc., Attn: Legal, 548 Market Street, San Francisco, CA 94104, USA.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="1 November 2026"
      intro="These terms govern your use of Lumen. They are written to be clear about responsibilities on both sides — what we provide, what we expect from you, and how we handle the data you trust us with."
      sections={sections}
    />
  );
}
