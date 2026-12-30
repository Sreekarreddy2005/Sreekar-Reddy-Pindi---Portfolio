/** Follows the flow in the public repository (backend/api.py and agent/sahayam_engine.py). */
export type TurnNode = {
  id: string;
  name: string;
  lane: "reply" | "after";
  plain: string;
  input: string;
  decision: string;
  output: string;
  failure: string;
};

export const turnNodes: TurnNode[] = [
  {
    id: "guard",
    name: "Safety check",
    lane: "reply",
    plain: "Personal details are scrubbed and the message is screened before anything else happens.",
    input: "“I can't choose a first engineering project. A weather app, or something with sensors?”",
    decision: "Is this safe to process?",
    output: "The cleaned message continues. A blocked message gets a reason instead of a reply.",
    failure: "An ordinary sentence is blocked because it looks suspicious.",
  },
  {
    id: "planner",
    name: "Planner",
    lane: "reply",
    plain: "Decides what this turn should do, then reviews its own plan against written guardrails.",
    input: "Recent messages, the conversation stage and the coaching rules for that stage.",
    decision: "Ask, reflect or move on? Does the plan pass the review?",
    output: "A short instruction for the reply. A rejected plan is replaced with a gentle, safe one.",
    failure: "The model approves a weak plan, because it is reviewing its own work.",
  },
  {
    id: "search",
    name: "Lookup",
    lane: "reply",
    plain: "Only for factual questions: fetches current information to ground the answer.",
    input: "A search query, when the planner asked for one.",
    decision: "Is there anything to look up?",
    output: "Search results, or nothing.",
    failure: "The search fails and the reply has to continue without it.",
  },
  {
    id: "executor",
    name: "Executor",
    lane: "reply",
    plain: "Writes what Sahayam actually says, following the plan.",
    input: "The plan, relevant memories and any lookup.",
    decision: "How to say it naturally.",
    output: "“Which of the two would you still open on a bad week? Start there.”",
    failure: "The reply drifts from the plan or sounds generic.",
  },
  {
    id: "extractor",
    name: "Extractor",
    lane: "after",
    plain: "After the reply is sent, notes what was learned so later turns can use it.",
    input: "The message and the reply.",
    decision: "What is worth remembering?",
    output: "Updated profile notes, for example: enjoys hands-on work.",
    failure: "A passing remark is stored as a lasting trait.",
  },
  {
    id: "evaluator",
    name: "Quality evaluator",
    lane: "after",
    plain: "A separate small model scores the reply in the background, without delaying the person.",
    input: "The message and the reply.",
    decision: "Was it mainly supportive, curious or practical?",
    output: "Scores saved for later review.",
    failure: "It runs after sending, so it can report a poor reply but cannot stop it.",
  },
];

export const stack = [
  ["Orchestration", "A LangGraph graph runs planner, lookup and executor in order."],
  ["Models", "The README lists local models through Ollama: Llama 3.1 8B for conversation, Qwen 2.5 7B for planning and extraction, Phi-3 mini for scoring."],
  ["Memory", "PostgreSQL with pgvector. Conversation state is kept per conversation."],
  ["Service and interface", "A FastAPI service streams the reply to a Next.js interface."],
] as const;
