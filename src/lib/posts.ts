export type PostCategory = "Research" | "Engineering" | "Playbook" | "Product";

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
    slug: "the-quiet-churn-youre-not-measuring",
    title: "The quiet churn you’re not measuring",
    excerpt:
      "Churn dashboards show you the exit. They rarely show you the drift. Here are the five signals that appear weeks before a customer cancels — and how to catch them.",
    category: "Research",
    date: "2026-05-14",
    displayDate: "14 May 2026",
    readingTime: "8 min read",
    featured: true,
    author: {
      name: "Maya Chen",
      role: "Co-founder & CEO",
      initials: "MC",
      color: "#c4b5fd",
    },
    content: [
      {
        type: "p",
        text: "Every customer team has a churn chart. It is usually a red line that goes down and to the right, annotated after the fact. It tells you who left, how much revenue walked out, and which segment to blame. What it almost never tells you is when the decision actually happened.",
      },
      {
        type: "p",
        text: "In our analysis of 4,800 cancellation conversations, the exit was rarely the moment of the decision. It was the paperwork. The decision itself arrived weeks earlier, quietly, in the way the customer started using the product — and the way they stopped talking to you.",
      },
      { type: "h2", text: "Churn is a sequence, not an event" },
      {
        type: "p",
        text: "When we reconstructed the 60 days before cancellation for a sample of accounts, the same five signals kept appearing. None of them were flagged by the health score.",
      },
      {
        type: "list",
        items: [
          "Effort crept up. The same job took more steps, more replies, or more time in support. Volume stayed flat; friction did not.",
          "Sentiment shifted before volume did. Customers who were about to leave often got quieter, not louder. When they did write in, the tone was flat and procedural.",
          "The champion went dark. The person who originally bought the product stopped opening shared reports, attending QBRs, or replying in the shared channel.",
          "Workarounds appeared. Tickets started mentioning spreadsheets, side tools, or manual exports — signs that your product had stopped being the source of truth.",
          "Pricing questions arrived early. Not negotiation, but orientation: asking about downgrade paths, seat minimums, or what happens to data after cancellation.",
        ],
      },
      {
        type: "quote",
        text: "We thought we lost them on renewal day. When we read the last 60 days of tickets, we had actually lost them in week two.",
      },
      { type: "h2", text: "Why dashboards miss the drift" },
      {
        type: "p",
        text: "Health scores are built on structured signals: logins, seats, feature usage, ticket counts. These are excellent at describing what happened and terrible at explaining why. The drift is textual. It lives in a sentence like “we can just do this manually for now,” buried in a thread tagged “billing” because that was the closest category available.",
      },
      {
        type: "p",
        text: "The second problem is aggregation. A single account showing one weak signal is noise. Three accounts showing the same weak signal in the same week is a pattern. Most teams never compare the unstructured signal across accounts because doing so requires reading everything, which is exactly the job nobody has time for.",
      },
      { type: "h2", text: "How to instrument the drift" },
      {
        type: "p",
        text: "You do not need a perfect model. You need three habits, applied consistently.",
      },
      {
        type: "list",
        items: [
          "Measure effort per outcome, not just volume. Track replies per resolution, time-in-queue for repeat issues, and number of touchpoints before an answer. Rising effort is an early warning that the product is failing quietly.",
          "Watch theme velocity at the account level. A theme that grows 3× in a single account over two weeks matters more than a theme that is globally large but flat.",
          "Read the last ten negative conversations before every renewal. Not the summary — the actual sentences. Lumen users can ask “what changed in this account in the last 60 days?” and get the timeline with links, which turns a 30-minute prep into a two-minute one.",
          "Close the loop publicly. When a customer reports friction and the next release fixes it, tell them. The absence of that feedback loop is itself a churn signal.",
        ],
      },
      {
        type: "p",
        text: "One Northwind customer success lead put it simply: “I used to prepare for renewals by looking at usage charts. Now I prepare by asking what annoyed them this quarter.” Their team reduced preventable churn by 18% in two quarters without changing the product once. They changed the timing of the conversation.",
      },
      { type: "h2", text: "The uncomfortable conclusion" },
      {
        type: "p",
        text: "Most churn is not a surprise. It is a decision your data already contains, expressed in language you were not reading at the moment it mattered. The opportunity is not better prediction. It is earlier listening, with enough structure to act on what you hear.",
      },
      {
        type: "p",
        text: "Start with one segment. Read the last 60 days of conversations for every account that renewed at a discount or cancelled in the last quarter. You will find your own version of the same five signals. Then instrument them before the next cohort arrives.",
      },
    ],
  },
  {
    slug: "how-we-cut-insight-latency-from-days-to-minutes",
    title: "How we cut insight latency from days to minutes",
    excerpt:
      "Speed is not just infrastructure. It is the difference between a question asked and a decision made. A look inside the three latencies we obsess over at Lumen.",
    category: "Engineering",
    date: "2026-04-02",
    displayDate: "2 April 2026",
    readingTime: "6 min read",
    author: {
      name: "Dmitri Sokolov",
      role: "Co-founder & CTO",
      initials: "DS",
      color: "#8ad7ff",
    },
    content: [
      {
        type: "p",
        text: "When we started Lumen, the median time to answer a customer-insight question inside a mid-size company was about three weeks. The data existed. The question existed. The gap was a queue: a request, a prioritization meeting, a SQL task, a chart, a review. By the time the answer arrived, the decision had already been made by instinct.",
      },
      {
        type: "p",
        text: "We decided the product metric that mattered was not accuracy alone, but time-to-insight: the interval between a person wondering something and trusting the answer enough to act. Everything in our stack is organized around shrinking it.",
      },
      { type: "h2", text: "The three latencies" },
      {
        type: "p",
        text: "Time-to-insight decomposes into three distinct problems. Treating them as one is how systems end up fast at the wrong thing.",
      },
      {
        type: "list",
        items: [
          "Ingestion latency: how long it takes a new conversation to become queryable. A ticket closed at 9am should be part of an answer by 9:01am, not tomorrow night.",
          "Retrieval latency: how long it takes to find the relevant slice of millions of conversations. This is where naive vector search falls over, because “relevant” is rarely just semantic similarity.",
          "Trust latency: how long a human spends verifying the answer before believing it. This is the least discussed and usually the largest. A two-second answer nobody trusts is slower than a two-minute answer with receipts.",
        ],
      },
      { type: "h2", text: "Ingestion: stream, do not batch" },
      {
        type: "p",
        text: "Early on we polled every source on a schedule. It was simple and wrong. A support team that fixes an outage at 10am does not want to wait until the nightly sync to see the sentiment recover. We moved to event-driven ingestion with per-source watermarks. Webhooks where available, change-data-capture where not, and a small polling fallback for sources that refuse to be modern.",
      },
      {
        type: "p",
        text: "Each conversation is normalized into a channel-agnostic envelope, enriched asynchronously, and indexed in stages. The searchable fields land first; embeddings and theme assignments follow within seconds. Queries never wait for enrichment to finish — they degrade gracefully to lexical results and upgrade themselves on the next poll.",
      },
      {
        type: "quote",
        text: "The goal is not a perfect index. It is an index that is never more than a minute behind the conversation.",
      },
      { type: "h2", text: "Retrieval: hybrid, filtered, and boring" },
      {
        type: "p",
        text: "Pure semantic search is wonderful at finding paraphrases and terrible at honoring constraints. Ask “which enterprise accounts mentioned SSO in Q1?” and a vector index will happily return a small-team ticket about single sign-on because the embedding is close. The fix is not a bigger model. It is a planner.",
      },
      {
        type: "p",
        text: "We parse every question into hard filters (time, account tier, source, sentiment) and soft concepts (themes, paraphrases, intent). Hard filters execute first against columnar indexes. Soft concepts run as a hybrid of lexical BM25 and dense retrieval over the filtered set. A reranker then orders the final candidates, and a deterministic evidence packer attaches the exact spans used to answer.",
      },
      {
        type: "p",
        text: "The most important engineering decision was to make the evidence pack first-class. Every answer is generated from a bounded, inspectable set of quotations. If retrieval cannot find enough evidence, the product says so instead of inventing confidence. That constraint makes the system both more honest and easier to debug.",
      },
      { type: "h2", text: "What we measure" },
      {
        type: "p",
        text: "We track p50 and p95 for each stage, but the number we watch most is the ratio of questions that receive a follow-up question from the user. A follow-up usually means the first answer was close but not actionable — a retrieval quality problem disguised as a latency problem. When we cut that ratio, time-to-insight drops more than any infrastructure change we have made.",
      },
      {
        type: "list",
        items: [
          "p95 ingestion from source event to queryable: 41 seconds across all connectors.",
          "p95 retrieval and answer generation for a 90-day window: 3.8 seconds.",
          "Share of answers with inline evidence: 100%, enforced at the schema level.",
          "Median human verification time in usability tests: 22 seconds, down from 4 minutes in our first prototype.",
        ],
      },
      {
        type: "p",
        text: "None of this is exotic. Streaming ingestion, hybrid retrieval, and evidence-first generation are well-understood techniques. The difference is refusing to let any of the three latencies drift, because the product only works when the answer arrives while the question is still alive.",
      },
    ],
  },
  {
    slug: "a-field-guide-to-asking-better-customer-questions",
    title: "A field guide to asking better customer questions",
    excerpt:
      "“What do customers want?” is not a question — it is a wish. Four question shapes that consistently produce decisions instead of mush.",
    category: "Playbook",
    date: "2026-03-11",
    displayDate: "11 March 2026",
    readingTime: "5 min read",
    author: {
      name: "Priya Raman",
      role: "Head of Customer",
      initials: "PR",
      color: "#cdf76d",
    },
    content: [
      {
        type: "p",
        text: "The most common question we hear from new Lumen users is some version of: “What do customers want?” It is a reasonable thing to wonder, and a terrible thing to ask a data system. It has no time boundary, no segment, and no decision attached. The answer is always a list of themes, and the list is always true and useless.",
      },
      {
        type: "p",
        text: "Better questions are not longer or more technical. They are shaped so that any credible answer forces a choice. Here are the four shapes that work, with real examples from customer teams.",
      },
      { type: "h2", text: "Start with the decision, then walk backwards" },
      {
        type: "p",
        text: "Before you type a question, finish this sentence: “If the answer is X, we will do Y.” If you cannot finish it, you are browsing, not researching. Browsing is fine — but do it in a separate session and do not expect it to produce a roadmap.",
      },
      {
        type: "quote",
        text: "A good question has a decision hiding inside it. If nothing would change based on the answer, it is trivia.",
      },
      { type: "h2", text: "The four shapes" },
      {
        type: "list",
        items: [
          "Diagnosis: Why did a metric move? “Why did negative sentiment in EMEA increase last month?” This shape needs a time window and a segment. Ask for the top three drivers, not the full taxonomy.",
          "Comparison: How do two groups differ? “How do churned accounts describe onboarding compared with retained accounts?” This is where unstructured data beats dashboards, because the difference is usually in language, not volume.",
          "Trend: What is changing? “Which themes are growing fastest among enterprise accounts this quarter?” Ask for velocity, not totals. A small theme accelerating is more actionable than a large theme that is flat.",
          "Prediction: What is likely to happen? “Which accounts show the strongest churn signals for next quarter?” Treat this as a ranked hypothesis list, not a forecast. Use it to prioritize conversations, not to automate decisions.",
        ],
      },
      { type: "h2", text: "Ask for evidence, then read three receipts" },
      {
        type: "p",
        text: "Every Lumen answer includes the conversations behind it. The instinct is to skip them. Resist that instinct for at least three sources. You are not checking the math; you are checking whether the language matches the category. A theme called “pricing” that is actually about invoice confusion is a different problem with a different owner.",
      },
      {
        type: "p",
        text: "This is also how you catch the most expensive failure mode in customer research: a clean answer to a slightly wrong question. The receipts make the gap visible before it reaches a roadmap review.",
      },
      { type: "h2", text: "Three habits that compound" },
      {
        type: "list",
        items: [
          "Save the question, not just the answer. Recurring questions are dashboards in disguise. Put them on a schedule and let the trend line do the work.",
          "Write the follow-up before you read the answer. It forces you to think about what would change your mind. If nothing would, the question is not ready.",
          "Share the question with the answer. A shared conclusion invites debate; a shared question invites participation. Teams adopt questions faster than they adopt dashboards.",
        ],
      },
      {
        type: "p",
        text: "The goal is not to become a researcher. It is to make the customer present in the room when decisions happen. A well-shaped question is the shortest route we have found.",
      },
    ],
  },
  {
    slug: "designing-for-trust-in-ai-analytics",
    title: "Designing for trust in AI analytics",
    excerpt:
      "An answer is not an insight until someone believes it. How we designed Lumen to show its work, express uncertainty, and invite disagreement.",
    category: "Product",
    date: "2026-02-19",
    displayDate: "19 February 2026",
    readingTime: "7 min read",
    author: {
      name: "Jonas Weber",
      role: "Head of Product",
      initials: "JW",
      color: "#8ad7ff",
    },
    content: [
      {
        type: "p",
        text: "The first version of Lumen had a beautiful answer card. It was confident, concise, and almost completely untrusted. In usability tests, people would read it, nod, and then open a second tab to check the same thing manually. We had built a faster way to get an answer and a slower way to believe it.",
      },
      {
        type: "p",
        text: "That experience reshaped the product. Trust is not a model property. It is an interface property. A correct answer that cannot be inspected is functionally a rumor, and teams are right not to act on rumors.",
      },
      { type: "h2", text: "Show the receipt, not the reasoning" },
      {
        type: "p",
        text: "Our first instinct was to show a chain of reasoning. It felt transparent. It was actually noise. Users do not want to audit the model's internal monologue; they want to verify the claim against the source. So every answer now carries a compact evidence pack: the exact conversations, quoted spans, and dates that support it. One click expands the context.",
      },
      {
        type: "p",
        text: "The design constraint is strict: if we cannot produce evidence, we do not produce a confident answer. The interface has a dedicated state for “not enough signal,” and it is used more often than you might expect. That state has done more for trust than any accuracy improvement we have shipped.",
      },
      {
        type: "quote",
        text: "Confidence is cheap to render and expensive to earn. The interface should reflect that asymmetry.",
      },
      { type: "h2", text: "Make uncertainty legible, not decorative" },
      {
        type: "p",
        text: "Most products express uncertainty with a percentage that nobody understands. We use plain language and a visual hierarchy instead. “Strong signal across 412 conversations” looks different from “Early signal — 9 conversations, all from one account.” Both are useful; conflating them is not.",
      },
      {
        type: "list",
        items: [
          "Volume is shown next to every claim, not hidden in a tooltip.",
          "Coverage is explicit: which channels were searched, and which were excluded because they were not connected.",
          "Ranges are preferred to point estimates when the underlying data is sparse.",
          "A low-confidence answer is visually quieter and never auto-promoted to an alert.",
        ],
      },
      { type: "h2", text: "Let people disagree with the answer" },
      {
        type: "p",
        text: "The most valuable interaction in Lumen is not the answer. It is the small “this is wrong” control next to a theme. Disagreement is a signal about taxonomy, retrieval, or the customer's actual language — and all three are fixable. We route every correction to a review queue and show the effect in the next answer.",
      },
      {
        type: "p",
        text: "This also changes the social dynamic. When an answer can be challenged, the conversation moves from “the AI says” to “here is what the evidence says, and here is where I think it is incomplete.” That is a much better room to be in.",
      },
      { type: "h2", text: "Trust is a loop, not a badge" },
      {
        type: "p",
        text: "We measure trust with a simple proxy: the share of answers that are shared, saved, or acted on without an export to a spreadsheet. When that number rises, people are not just reading — they are relying. It is the only metric we have found that predicts whether a team renews.",
      },
      {
        type: "p",
        text: "AI can compress the distance between a question and an answer. It cannot compress the distance between an answer and a decision. That last mile is design work: evidence, uncertainty, and permission to disagree. We are still building it.",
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
  "Playbook",
  "Product",
];
