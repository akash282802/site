export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What counts as a conversation?",
    answer:
      "A conversation is any inbound unit of customer feedback — a support ticket, a call transcript, a review, a survey response, or a chat thread. Messages inside the same thread are grouped together, so you only pay once per conversation.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most teams are live in under ten minutes. Connect a source with a read-only key, and Lumen backfills up to three years of history, groups it into themes, and starts answering questions immediately. No schema, no warehouse, no data team required.",
  },
  {
    question: "Is our customer data used to train models?",
    answer:
      "Never. Your data is encrypted in transit and at rest, isolated per workspace, and never used to train shared or third-party models. We are SOC 2 Type II certified, GDPR-ready, and offer data residency in the US and EU.",
  },
  {
    question: "Which tools does Lumen integrate with?",
    answer:
      "Zendesk, Intercom, Front, HubSpot, Salesforce, Gong, Zoom, Slack, Jira, Linear, App Store Connect, Trustpilot, G2, Discord, and 25+ more. There is also a typed API and webhooks for anything custom.",
  },
  {
    question: "Can I keep my existing tags and themes?",
    answer:
      "Yes. Lumen learns your taxonomy during onboarding and maps existing tags to themes. You can rename, merge, or pin themes at any time, and every answer respects those definitions.",
  },
  {
    question: "What happens when my trial ends?",
    answer:
      "Nothing breaks. Your workspace moves to the free Starter plan, and your data stays available for 90 days. Upgrade whenever you are ready — no card is required to start the trial.",
  },
  {
    question: "Do you offer discounts for startups or nonprofits?",
    answer:
      "Yes. Eligible startups under 20 people get 50% off Team for the first year, and registered nonprofits get 40% off any plan. Reach out to hello@lumen.so with a little context.",
  },
];

export const pricingFaqs = faqs.slice(0, 5);
