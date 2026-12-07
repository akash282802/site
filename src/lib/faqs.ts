export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What would a ward pilot actually involve?",
    answer:
      "One ward, a small group of officers, and a partner-approved sample of complaints. We would map the ward's categories and departments, configure SLA hours, tune the duplicate radius, and review accuracy and workflow every week. The academic prototype would not connect to live government systems during the pilot.",
  },
  {
    question: "Is there a price for the prototype?",
    answer:
      "No. NagarSetu is an academic project, not a commercial product. There are no paid plans, subscriptions, or per-ticket fees. Any pilot would be a research collaboration, agreed in writing with the partner institution and municipal body.",
  },
  {
    question: "Who owns the data in a pilot?",
    answer:
      "The municipal partner would own its complaint data. The project team would process it only for the agreed pilot, under a data processing agreement, and would not use it for advertising or shared model training. The current prototype uses fictional data only.",
  },
  {
    question: "What still needs to be built before public use?",
    answer:
      "Production authentication, rate limiting, accessibility checks, stronger persistent storage, a full privacy review, and authorized integrations with municipal systems. The synopsis lists these as planned work, not finished features.",
  },
  {
    question: "Can the team present the prototype?",
    answer:
      "Yes. We can walk through the multilingual intake, triage queue, duplicate merge, and officer dashboard on fictional data. Write to hello@nagarsetu.in with a preferred date and the audience.",
  },
];

export const pilotFaqs = faqs;
