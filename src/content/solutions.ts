/**
 * Five solution stories from one engagement. `status` should only change to
 * "Prototype", "Implemented" or "Live" when you have evidence for that module.
 * `results` stays empty until you have a verified measure; empty sections are hidden.
 */
export type Solution = {
  slug: "social-campaigns" | "editorial-automation" | "search-visibility" | "enquiry-routing" | "marketing-analytics";
  title: string;
  short: string;
  category: string;
  status: "Solution design" | "Prototype" | "Implemented" | "Live";
  summary: string;
  tags: string[];
  problem: string;
  affected: string;
  role: string;
  designed: string[];
  map: string[];
  decision: { chose: string; rejected: string; tradeoff: string };
  measure: string[];
  technical: string[];
  results?: string[];
  enquiry: string;
};

export const engagement = {
  id: "marketing-workflow",
  client: "CyberAscent",
  title: "A marketing workflow with review between draft and publication",
  statement: "I designed a marketing workflow for CyberAscent that puts review between AI-generated drafts and publication.",
  milestone: "I worked on the solution through its Wave 4 development milestone.",
  note: "The five stories below are one engagement, not five contracts. Each is shown as a solution design with invented data.",
};

const role = "Solution design and architecture";

export const solutions: Solution[] = [
  {
    slug: "social-campaigns",
    title: "Social campaign planning and review",
    short: "Campaign review",
    category: "Marketing operations",
    status: "Solution design",
    summary: "One brief becomes a draft per channel, and an editor can send back just the one that needs work.",
    tags: ["Draft generation", "Version approval", "Audit log"],
    problem: "A campaign brief turns into several posts, and each channel needs its own wording. Claims slip in that nobody agreed to.",
    affected: "The marketer writing the posts and the person who answers for what the company says.",
    role,
    designed: [
      "A single factual brief that every draft is generated from.",
      "A separate version history for each channel.",
      "Approval tied to one version, which expires when that version is edited.",
    ],
    map: ["Brief agreed", "Drafts per channel", "Editor reviews each", "Approved version locked", "Scheduled by a person"],
    decision: {
      chose: "Approve each channel version separately.",
      rejected: "One approval for the whole campaign.",
      tradeoff: "It costs the editor a few more clicks. In return, a late edit to one post cannot ride on an approval given to another.",
    },
    measure: ["Time from first draft to approval", "Share of drafts returned for unsupported claims"],
    technical: [
      "Each draft carries a version number; an approval records the number it approved.",
      "Publishing checks that the approved number equals the current number.",
      "A repeated approve request returns the earlier result instead of acting twice.",
    ],
    enquiry: "campaign review",
  },
  {
    slug: "editorial-automation",
    title: "Editorial operations and blog publishing",
    short: "Editorial workflow",
    category: "Content operations",
    status: "Solution design",
    summary: "The steps between a topic suggestion and a reviewed article, with sources checked before anyone presses publish.",
    tags: ["Outline", "Source review", "Publish decision"],
    problem: "Topics pile up, drafts wait for review, and a confident sentence with no source can reach the website.",
    affected: "Writers, the reviewing editor and readers who trust the article.",
    role,
    designed: [
      "An outline stage that is agreed before a full draft is written.",
      "A source list where each factual claim points to something checkable.",
      "A metadata preview and an explicit publish, hold or return decision.",
    ],
    map: ["Topic suggested", "Outline agreed", "Draft written", "Sources checked", "Metadata previewed", "Publish decision"],
    decision: {
      chose: "Block publication while any claim lacks a source.",
      rejected: "Publish with a warning and fix later.",
      tradeoff: "Some articles wait a day longer. Corrections after publication are slower and more public than that wait.",
    },
    measure: ["Editor time spent per article", "Number of revisions before approval"],
    technical: [
      "A claim is stored with its source reference; a missing reference is a state, not a comment.",
      "If a source cannot be opened, the claim returns to the writer with the reason.",
      "The article body is versioned, and approval follows the version.",
    ],
    enquiry: "editorial and publishing workflow",
  },
  {
    slug: "search-visibility",
    title: "Search and AI visibility",
    short: "Search visibility",
    category: "Search",
    status: "Solution design",
    summary: "Find pages that are hard for search engines and AI answer tools to understand, then show the editorial repair beside the old version.",
    tags: ["SEO", "Answer engines", "Before and after"],
    problem: "A business publishes pages but cannot tell why some are not found, repeat each other or answer a question badly.",
    affected: "Prospective customers who never reach the page, and the team that keeps writing without knowing what helps.",
    role,
    designed: [
      "Technical checks for missing descriptions, duplicate topics and unsupported answers.",
      "A repair view that sets the new version beside the previous one.",
      "Three separate reports, so a passing check is never presented as more traffic.",
    ],
    map: ["Pages crawled", "Issues listed", "Editor repairs", "Compare versions", "Watch each signal"],
    decision: {
      chose: "Report checks, impressions and AI mentions separately.",
      rejected: "A single visibility score.",
      tradeoff: "One number is easier to show a manager. It also hides which of three unrelated things changed.",
    },
    measure: ["Technical checks passing", "Search impressions from Search Console", "Mentions in a fixed sample of AI questions"],
    technical: [
      "SEO helps search engines read and rank a page.",
      "Answer engine optimisation shapes a page so a direct question gets a direct, supported answer.",
      "Generative engine optimisation concerns whether AI tools can use and cite the page. Nobody can promise that they will.",
    ],
    enquiry: "search visibility",
  },
  {
    slug: "enquiry-routing",
    title: "WhatsApp enquiry routing and sales handoff",
    short: "Enquiry routing",
    category: "Sales operations",
    status: "Solution design",
    summary: "Ask an enquirer only what matters, then give a person a short summary so nobody has to ask again.",
    tags: ["Consent", "Human handoff", "Fictional contacts"],
    problem: "Enquiries arrive at all hours, details are asked twice and some are never answered.",
    affected: "The person enquiring and the sales team piecing together what was said.",
    role,
    designed: [
      "Different questions for an individual learner and for a team.",
      "A handoff summary that states what is known and what is not.",
      "A rule that uncertain or commercially sensitive questions go to a person.",
    ],
    map: ["Enquiry arrives", "Individual or team", "Relevant questions", "Summary prepared", "Person replies"],
    decision: {
      chose: "Let a person answer pricing and commitments.",
      rejected: "A bot that answers every question.",
      tradeoff: "Some replies wait for working hours. A wrong price or promise sent instantly costs more than a short wait.",
    },
    measure: ["Time to a first human response", "Share of handoffs where the salesperson had to ask again"],
    technical: [
      "Follow-up messages are sent only where the enquirer has agreed to them.",
      "The assistant does not state prices.",
      "If a message cannot be classified, it goes to a person with the original text attached.",
    ],
    enquiry: "enquiry handling",
  },
  {
    slug: "marketing-analytics",
    title: "Marketing analytics and attribution",
    short: "Attribution",
    category: "Analytics",
    status: "Solution design",
    summary: "Connect a campaign to a visit, a request and a confirmed outcome, and be honest about what cannot be connected.",
    tags: ["Funnel", "De-duplication", "Unknown sources"],
    problem: "Reports count clicks and forms, but nobody can say which activity led to a sale, or whether it did.",
    affected: "Whoever decides where next month's budget goes.",
    role,
    designed: [
      "One record per person's journey from campaign to outcome.",
      "Duplicate events counted once.",
      "An unknown source shown as unknown rather than shared out among channels.",
    ],
    map: ["Campaign", "Visit", "Request", "Confirmed outcome", "Report"],
    decision: {
      chose: "Count a sale only when a person confirms it.",
      rejected: "Treat every form submission as a conversion.",
      tradeoff: "The numbers are smaller and arrive later. They can be compared with what actually reached the bank.",
    },
    measure: ["Share of outcomes with a known source", "Duplicate events removed per week"],
    technical: [
      "Events carry an identifier so a resent event does not add to the total.",
      "An enquiry and a completed sale are different states.",
      "Attribution uses the first known source and says so on the report.",
    ],
    enquiry: "marketing measurement",
  },
];

export const bySlug = (slug: string) => solutions.find((s) => s.slug === slug);

export const sharedLayer = [
  {
    title: "Where human judgement belongs",
    text: "Anything that speaks for the business (a claim, a price, a promise or a publication) waits for a named person.",
  },
  {
    title: "What an edit does to approval",
    text: "An editor approves a particular version. If the headline changes, that approval should expire. Otherwise the system could publish a claim the editor never saw.",
  },
  {
    title: "How a failed job is recovered",
    text: "The job keeps its last good state. A retry starts from there, and a repeated request does not perform the action twice.",
  },
];
