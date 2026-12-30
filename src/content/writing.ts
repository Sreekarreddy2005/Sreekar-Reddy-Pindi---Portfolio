const base = "https://medium.com/@sreekarreddypindi/";

/** Newest first. The first three appear on the home page unless `home` says otherwise. */
export const articles: {
  title: string;
  url: string;
  date: string;
  description: string;
  art: "harness" | "split" | "test" | "rerank" | "parallax" | "distil";
  home?: boolean;
  /** File name stem in public/covers. Articles without one keep the line drawing. */
  cover?: string;
}[] = [
  {
    title: "The AI Coding Setup I’d Give My Team in 2026",
    url: base + "the-ai-coding-setup-id-give-my-team-in-2026-harness-engineering-3b7c75ae85b1",
    date: "December 2026",
    description: "How a small team can set up AI-assisted development with shared memory, parallel agents and a limited budget.",
    art: "harness",
    home: true,
    cover: "ai-coding",
  },
  {
    title: "Stop Making One LLM Do Everything: Engineering Efficient Multi-Agent AI on Local Hardware",
    url: base + "stop-making-one-llm-do-everything-engineering-efficient-multi-agent-ai-on-local-hardware-63ecf7f64d31",
    date: "December 2026",
    description: "Why dividing work between smaller models can beat asking one large model to do all of it.",
    art: "split",
    home: true,
    cover: "multi-agent",
  },
  {
    title: "Why AI Agents Fail in Production — and How to Test Yours Before Launch",
    url: base + "why-ai-agents-fail-in-production-and-how-to-test-yours-before-launch-d5be95dfe7ff",
    date: "November 2026",
    description: "Tool failures, false success reports and human handoffs, with a checklist to run before launch.",
    art: "test",
    home: true,
    cover: "reliability",
  },
  {
    title: "Your Chatbot Says “I Understand.” That’s the Problem.",
    url: base + "your-chatbot-says-i-understand-thats-the-problem-f09184300770",
    date: "November 2026",
    description: "Choosing between candidate replies so a conversation does not settle for the generic one.",
    art: "rerank",
  },
  {
    title: "The Parallax Trap: Your Detector Sees a Car. Your Distance Calculator Sees the Wrong Point.",
    url: base + "the-parallax-trap-your-detector-sees-a-car-your-distance-calculator-sees-the-wrong-point-315a859e67bb",
    date: "November 2026",
    description: "Why the point you measure from matters when turning pixels into metres.",
    art: "parallax",
  },
  {
    title: "How We Distilled GPT-4 into a 7B Edge Model for Empathetic AI Mentorship",
    url: base + "how-we-distilled-gpt-4-into-a-7b-edge-model-for-empathetic-ai-mentorship-14049ca52411",
    date: "October 2026",
    description: "Synthetic conversations, QLoRA fine-tuning and running a mentoring model locally.",
    art: "distil",
  },
];
