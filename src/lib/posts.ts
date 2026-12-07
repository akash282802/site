export type PostCategory = "Research" | "Engineering" | "Design" | "Field notes";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: PostCategory;
  date: string;
  displayDate: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
    initials: string;
    color: string;
  };
  featured?: boolean;
  content: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "why-civic-complaints-disappear",
    title: "Why civic complaints disappear between the citizen and the ward",
    excerpt:
      "A blocked drain is reported three times, in three formats, and still waits behind routine maintenance. The gap is rarely a lack of concern — it is a lack of structure.",
    category: "Research",
    date: "2026-11-18",
    displayDate: "18 November 2026",
    readingTime: "7 min read",
    featured: true,
    author: {
      name: "Raiyan Hasan",
      role: "Project lead · B.Tech IT",
      initials: "RH",
      color: "#c4b5fd",
    },
    content: [
      {
        type: "p",
        text: "A civic complaint usually begins in informal language. Someone writes that the drain near the school is overflowing, attaches a photograph taken at an angle, and adds a landmark that only a neighbour would recognise. Another resident sends a voice note in Hindi. A third reports the same spot without a location at all, because the form asked for a ward number they do not know.",
      },
      {
        type: "p",
        text: "By the time these reach a ward office, they may exist as three unrelated records. None of them carries a category, a severity, a responsible department, or a deadline. The backlog grows, and the standing hazard waits behind routine maintenance because nothing connects the reports to the same physical incident.",
      },
      { type: "h2", text: "The problem is not only volume" },
      {
        type: "p",
        text: "It is tempting to describe civic grievance redressal as a queue problem: too many complaints, too few officers. Volume matters, but the more expensive failure is structural. A complaint that cannot be classified, located, merged, routed, and tracked is difficult to act on even when there are only a few of them.",
      },
      {
        type: "list",
        items: [
          "Classification is manual. Officers read free text and decide which category and department apply.",
          "Location is inconsistent. Some reports carry coordinates, others a landmark, others a ward name that may be wrong.",
          "Duplicates are invisible. Repeated reports about one drain inflate the queue without adding information.",
          "Priority is flat. A standing hazard near a school route can look identical to a routine request.",
          "Acknowledgement is missing. Citizens receive no ticket, no status, and no reason to trust the process.",
        ],
      },
      {
        type: "quote",
        text: "The complaint does not disappear because nobody cares. It disappears because the system never turned it into something a department could own.",
      },
      { type: "h2", text: "What existing platforms already do well" },
      {
        type: "p",
        text: "Public systems have shown the value of accessible reporting and transparent tracking. CPGRAMS offers a unified grievance portal with a registration identifier. Swachhata-MoHUA supports photo-based municipal reporting with location information. FixMyStreet places issues on a map, routes them to an authority, and can suggest similar nearby reports.",
      },
      {
        type: "p",
        text: "NagarSetu does not claim to replace these systems. The academic project asks a narrower question: can a guided multilingual agent, deterministic geospatial rules, and a simple officer dashboard be combined into one reproducible workflow on a controlled dataset?",
      },
      { type: "h2", text: "The design opportunity" },
      {
        type: "p",
        text: "The opportunity is integration, not novelty for its own sake. Intake should ask for the missing landmark before filing. Classification should explain its category and severity rather than return a silent label. Location matching should be deterministic enough to test. Duplicate consolidation should preserve the original reports while giving officers one issue with a report count. SLA calculations should come from timestamps, not from a dashboard that guesses.",
      },
      {
        type: "p",
        text: "That is the bridge NagarSetu is trying to build: a citizen-facing conversation on one side, a municipal work queue on the other, and a traceable ticket carrying the same facts across both.",
      },
      {
        type: "p",
        text: "The prototype is evaluated on 285 fictional complaints across ten Patna-area wards, including four spam examples. Those numbers describe a test set, not a deployed service. The honest claim is a working workflow and a measurable evaluation plan — not proven municipal impact.",
      },
    ],
  },
  {
    slug: "merging-fourteen-drain-reports",
    title: "Merging fourteen drain reports into one issue",
    excerpt:
      "Category, proximity, time, and text similarity do most of the work. Union-find does the rest. A look inside the duplicate consolidation in NagarSetu.",
    category: "Engineering",
    date: "2026-10-29",
    displayDate: "29 October 2026",
    readingTime: "6 min read",
    author: {
      name: "Akash Chandra Verma",
      role: "Engineering · B.Tech IT",
      initials: "AV",
      color: "#8ad7ff",
    },
    content: [
      {
        type: "p",
        text: "One overflowed drain can produce a dozen reports in a week. The first is detailed. The next few add a photograph. Later ones repeat the same sentence with a different landmark. To an officer, this looks like demand. To a resident, it is the same problem being ignored.",
      },
      {
        type: "p",
        text: "NagarSetu groups these reports into a single issue while keeping every original complaint attached. The count stays visible, so repeated reports still communicate urgency rather than disappearing into an average.",
      },
      { type: "h2", text: "Four conditions before two reports can merge" },
      {
        type: "list",
        items: [
          "Same category. A drainage report should not merge with a streetlight complaint, even if the coordinates match.",
          "Spatial proximity. The prototype uses a 70-metre radius around the reported location.",
          "Time window. Reports must fall within seven days of each other so an old repair is not merged with a new failure.",
          "Text similarity. Descriptions are compared after normalisation so unrelated issues at the same corner stay separate.",
        ],
      },
      {
        type: "p",
        text: "Each condition is deliberately simple. A learned similarity model could be stronger on paraphrases, but it would also make the merge harder to explain and harder to test. For an academic prototype, a rule that an officer can inspect is more useful than a score nobody can defend.",
      },
      { type: "h2", text: "Union-find, because duplicates arrive one at a time" },
      {
        type: "p",
        text: "Merging is not a single comparison. Report A may match B, B may match C, and A may be slightly outside the radius of C. If the system only compares each new report to the first one, it will miss the chain. NagarSetu treats reports as nodes and matching pairs as edges, then uses union-find to collapse each connected component into one issue.",
      },
      {
        type: "quote",
        text: "The output is not a pile of duplicate records. It is one issue with a report count, a location, a severity, and a timeline.",
      },
      {
        type: "p",
        text: "The original reports remain linked rather than deleted. That matters for two reasons: officers can still read the citizen's exact words, and the evaluation can audit why a merge happened. Deleting duplicates would make the dashboard cleaner and the system less honest.",
      },
      { type: "h2", text: "Where the thresholds fail" },
      {
        type: "p",
        text: "A 70-metre radius is a prototype choice, not a universal truth. In a dense market, two distinct problems can sit within 70 metres. On a long road, one problem can be reported from both ends and never merge. The seven-day window has the same weakness: a slow leak may be reported for weeks while the system treats each week as a new issue.",
      },
      {
        type: "list",
        items: [
          "Dense areas may need a smaller radius or a landmark-aware check.",
          "Linear features such as roads and drains may need distance-to-line rather than distance-to-point.",
          "Seasonal issues may need a longer window but a stricter text match.",
          "Every merge should be reversible by an officer without losing the underlying reports.",
        ],
      },
      {
        type: "p",
        text: "The prototype exposes these trade-offs instead of hiding them. The goal is not a perfect clustering algorithm. It is a queue where fourteen reports become one work item, and an officer can see why.",
      },
    ],
  },
  {
    slug: "multilingual-intake-that-asks-first",
    title: "Multilingual intake that asks before it guesses",
    excerpt:
      "Hindi, Hinglish, and English arrive in the same inbox. The hardest design question is not translation — it is knowing when to ask one more question.",
    category: "Design",
    date: "2026-10-07",
    displayDate: "7 October 2026",
    readingTime: "5 min read",
    author: {
      name: "Raiyan Hasan",
      role: "Project lead · B.Tech IT",
      initials: "RH",
      color: "#cdf76d",
    },
    content: [
      {
        type: "p",
        text: "A civic report is rarely a clean sentence. It is a mix of languages, a photograph, a landmark, and an implicit assumption that the reader knows the neighbourhood. A form that demands a category and a ward number before accepting the report has already lost.",
      },
      {
        type: "p",
        text: "NagarSetu accepts Hindi, Hinglish, and English in text, voice, or photo form. The agent's job is not to translate everything into formal English. It is to extract the facts needed for routing: what is wrong, where it is, how urgent it looks, and whether the report is genuine.",
      },
      { type: "h2", text: "Ask only for the missing field" },
      {
        type: "p",
        text: "If a citizen writes “Ward 12 ke paas naali overflow ho rahi hai” and attaches a photo, the system may already have a category and a rough location. If the report says only “paani bhar gaya hai”, the agent should ask which landmark is closest before filing. One targeted question is better than a five-field form.",
      },
      {
        type: "quote",
        text: "A follow-up is not friction if it replaces a form. It becomes friction when it asks for something the citizen already told us.",
      },
      {
        type: "list",
        items: [
          "Ask for a landmark when the text has no usable location and no GPS is shared.",
          "Ask for a photo when the description is ambiguous between categories.",
          "Do not ask for a ward number; derive it from coordinates where possible.",
          "Do not ask the citizen to choose a severity; explain the assessed severity instead.",
          "Stop asking after the routing fields are sufficient.",
        ],
      },
      { type: "h2", text: "Explain, then file" },
      {
        type: "p",
        text: "Every valid report is filed with a category, a 1–3 severity, a ward, and a short reason. The reason matters as much as the label. “Severity 3 because standing water is near a school route and fourteen reports were merged” is inspectable. A bare “Severity 3” is not.",
      },
      {
        type: "p",
        text: "The prototype uses a configured language or vision model with a keyword-rule fallback. If the model is uncertain, the fallback keeps classification deterministic rather than guessing silently. Irrelevant and spam submissions are rejected with a reason, not silently dropped.",
      },
      { type: "h2", text: "The limits of a three-language prototype" },
      {
        type: "p",
        text: "Hindi, Hinglish, and English are a starting point, not a claim of multilingual coverage. Dialects, mixed scripts, and ambiguous photographs remain uncertain. Voice and WhatsApp depend on external services and network access. Real microphone testing and accessibility checks are still outstanding.",
      },
      {
        type: "p",
        text: "The design principle is simple even where the technology is not: ask before you guess, show the reason, and let a human correct the result. That is what makes a conversational intake usable in a ward office rather than merely impressive in a demo.",
      },
    ],
  },
  {
    slug: "what-285-complaints-taught-us",
    title: "What 285 sample complaints taught us about triage",
    excerpt:
      "A small, repetitive dataset is still useful — if you are honest about what it can and cannot prove. Notes from building the NagarSetu evaluation set.",
    category: "Research",
    date: "2026-09-16",
    displayDate: "16 September 2026",
    readingTime: "6 min read",
    author: {
      name: "Akash Chandra Verma",
      role: "Engineering · B.Tech IT",
      initials: "AV",
      color: "#f2cf8a",
    },
    content: [
      {
        type: "p",
        text: "The NagarSetu prototype ships with 285 fictional complaints across ten Patna-area wards. Four are spam examples. The records vary in language, length, location detail, and input mode. They are enough to exercise the workflow and not enough to claim real-world accuracy.",
      },
      {
        type: "p",
        text: "That distinction matters. An academic evaluation can show that a pipeline runs, that categories are assigned consistently on labelled samples, and that duplicates merge under stated conditions. It cannot show how the system performs on unseen dialects, ambiguous photographs, or the political reality of a live ward office.",
      },
      { type: "h2", text: "What the sample set is good for" },
      {
        type: "list",
        items: [
          "Exercising the full path from intake to ticket to dashboard.",
          "Comparing category labels against a hand-checked reference.",
          "Testing nearby versus distant duplicate scenarios with known distances.",
          "Checking SLA deadlines against timestamps rather than visual guesses.",
          "Reproducing failures: a report that merges incorrectly can be replayed.",
          "Demonstrating the interface with data that contains no real citizen information.",
        ],
      },
      { type: "h2", text: "What it cannot tell us" },
      {
        type: "p",
        text: "The dataset is small and repetitive. A classifier can look strong because similar sentences appear in both development and test portions. To reduce that risk, the plan holds back unseen examples for validation and reports accuracy separately from the development set.",
      },
      {
        type: "quote",
        text: "A number from a small sample is a direction, not a verdict. The evaluation should say which sample produced it.",
      },
      {
        type: "list",
        items: [
          "Dialect coverage is narrow; Hinglish in the sample is not representative of every region.",
          "Photographs are illustrative, not a benchmark for vision performance.",
          "Spam examples are few, so rejection accuracy is indicative at best.",
          "Ward centroids are approximate, so nearest-ward matching has known error.",
          "Officer behaviour is simulated; real escalation patterns may differ.",
        ],
      },
      { type: "h2", text: "How the evaluation is structured" },
      {
        type: "p",
        text: "Tests cover valid and invalid inputs, multilingual reports, nearby versus distant duplicates, unknown ticket IDs, SLA calculations, officer permissions, and persistence. Classification accuracy is measured on labelled samples and, separately, on unseen examples. Results from the existing sample are labelled preliminary.",
      },
      {
        type: "p",
        text: "The most useful outcome is not a single accuracy figure. It is a reproducible record of where the pipeline fails: which categories are confused, which distances merge distinct incidents, and which reports ask for a follow-up they do not need. Those failures are the next iteration's backlog.",
      },
      {
        type: "p",
        text: "NagarSetu is an academic prototype. It does not connect to live government systems, guarantee a physical repair, or use real citizen data during testing. Saying that plainly is part of the design, not a disclaimer bolted on at the end.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, count = 3): Post[] {
  return posts.filter((post) => post.slug !== slug).slice(0, count);
}

export const postCategories: Array<PostCategory | "All"> = [
  "All",
  "Research",
  "Engineering",
  "Design",
  "Field notes",
];
