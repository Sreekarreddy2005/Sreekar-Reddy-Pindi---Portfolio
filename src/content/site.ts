/** Person, links and organisations. Edit here; layout code does not need to change. */
export const person = {
  name: "Sreekar Reddy Pindi",
  firstName: "Sreekar",
  lastName: "Reddy Pindi",
  role: "Enterprise AI Solutions Specialist",
  headline: "Enterprise AI Solutions Specialist | AI Entrepreneur | Published Researcher",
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

/**
 * CyberAscent and Infihive describe the work done. The other three describe the organisation only,
 * from public pages, until the work done for each is confirmed.
 */
export const organisations: { name: string; detail?: string }[] = [
  {
    name: "CyberAscent",
    detail: "US-based cybersecurity training business. AI-assisted marketing automation: campaigns and approval, publishing, search visibility, enquiry handling and analytics. Solution design.",
  },
  {
    name: "Infihive Consulting Services LLC",
    detail: "US-based client organisation. Business consulting and AI solution work, connected to the CyberAscent marketing programme.",
  },
  {
    name: "Manne IT Solutions",
    detail: "Hyderabad-based software company with its own products and custom systems for HR, insurance, delivery and day-to-day business operations.",
  },
  {
    name: "Tectranz SkillTech Pvt. Ltd.",
    detail: "Hyderabad-based education business running cohort programmes in AI engineering and generative AI for students preparing for careers.",
  },
  {
    name: "Augur CyberX Pvt. Ltd.",
    detail: "IT and cybersecurity services firm in Bengaluru and Hyderabad: security consulting, vulnerability management, managed security and certification training.",
  },
];

export const offers = [
  {
    title: "AI opportunity assessment",
    buyer: "For a business owner or operations lead who knows work is slow or costly but not where AI would help.",
    deliverable: "A map of one existing process, where time is lost, and AI and automation opportunities ranked by value, feasibility, effort and risk.",
    action: "Ask for an assessment",
  },
  {
    title: "Working pilot",
    buyer: "For a team that wants evidence before committing: one well-defined workflow and real examples of it.",
    deliverable: "A pilot tested on approved examples against today's baseline, with the trade-offs reviewed together.",
    action: "Scope a pilot",
  },
  {
    title: "Implementation and integration",
    buyer: "For a company ready to put an approved AI capability into daily operation.",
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
  { step: "Discovery", detail: "Meet the people who own and do the work, gather requirements and write down where it waits." },
  { step: "Solution design", detail: "Test feasibility, propose a scope, and decide what a rule, a model and a person should each do." },
  { step: "Implementation", detail: "Build the narrowest version that runs on real examples." },
  { step: "Testing and release", detail: "Agree who approves what and what happens when a step fails, then test and plan deployment." },
  { step: "Measurement", detail: "Compare against the old way using a number chosen before building, and improve from there." },
];

/** Web3Forms delivers the contact form by email. This access key is public by design; it is not a password. */
export const formKey = "da592244-b969-4028-99b1-518b0df2f109";
