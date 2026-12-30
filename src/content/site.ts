/** Person, links and organisations. Edit here; layout code does not need to change. */
export const person = {
  name: "Sreekar Reddy Pindi",
  firstName: "Sreekar",
  lastName: "Reddy Pindi",
  role: "AI Solutions Architect",
  company: "Baagupadu",
  companyRole: "Co-founder and Chief AI Architect, Baagupadu",
  location: "India",
  /** Listed in the review note. Change it here if you want enquiries elsewhere. */
  email: "sreekar.pindi@baagupadu.com",
};

export const links = {
  github: "https://github.com/Sreekarreddy2005",
  repositories: "https://github.com/Sreekarreddy2005?tab=repositories",
  linkedin: "https://www.linkedin.com/in/sreekar-reddy-p-8bb249287/",
  medium: "https://medium.com/@sreekarreddypindi",
  baagupadu: "https://baagupadu.com/",
  baagupaduRepo: "https://github.com/Baagupadu/Baagupadu-AI-Companion",
};

/** Set NEXT_PUBLIC_SITE_URL (e.g. https://example.com) before building for production. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";

export const nav = [
  { href: "/", label: "Home" },
  { href: "/solutions/", label: "Solutions" },
  { href: "/work/", label: "Work" },
  { href: "/research/", label: "Research" },
  { href: "/writing/", label: "Writing" },
];

export const organisations = [
  "Manne IT Solutions",
  "CyberAscent",
  "Infihive Consulting Pvt. Ltd.",
  "Tectranz",
  "Augur CyberX",
];

export const offers = [
  {
    title: "AI workflow assessment",
    buyer: "For a founder or operations lead who knows work is slow but not where.",
    deliverable: "A map of one existing process, where time is lost, and opportunities ranked by expected effort and risk.",
    action: "Ask for an assessment",
  },
  {
    title: "Working pilot",
    buyer: "For a team with one well-defined workflow and examples of it.",
    deliverable: "A pilot tested on approved examples against today's baseline, with the trade-offs reviewed together.",
    action: "Scope a pilot",
  },
  {
    title: "Implementation and integration",
    buyer: "For a team ready to put an approved capability into daily use.",
    deliverable: "Connection to your software, defined human review and failure handling, documentation, and training for the people responsible.",
    action: "Plan an implementation",
  },
];

export const decisions = [
  {
    choice: "A simple rule",
    when: "The answer is fully known in advance.",
    example: "Enquiries arrive without a phone number. Make the field required. No model is needed.",
  },
  {
    choice: "A single model",
    when: "One judgement call over one piece of input.",
    example: "Sort an incoming message into sales, support or other, and send doubtful ones to a person.",
  },
  {
    choice: "Several agents",
    when: "The work splits into parts that can each be checked on their own.",
    example: "Market sizing and a competitor scan run separately, each gets reviewed, and only then is the plan written.",
  },
];

export const process_ = [
  { step: "Discovery", detail: "Watch how the work happens now and write down where it waits." },
  { step: "Solution design", detail: "Decide what a rule, a model and a person should each do." },
  { step: "Implementation", detail: "Build the narrowest version that runs on real examples." },
  { step: "Review", detail: "Agree who approves what, and what happens when a step fails." },
  { step: "Measurement", detail: "Compare against the old way using a number chosen before building." },
];

/** Web3Forms delivers the contact form by email. This access key is public by design; it is not a password. */
export const formKey = "da592244-b969-4028-99b1-518b0df2f109";
