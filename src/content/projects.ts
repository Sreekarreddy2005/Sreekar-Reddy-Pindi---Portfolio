import { links } from "./site";
import { solutions } from "./solutions";

export type ProjectType = "Business solution" | "Product" | "Engineering";

export type Project = {
  id: string;
  title: string;
  type: ProjectType;
  status: string;
  summary: string;
  tags: string[];
  href: string;
  external?: boolean;
  engagement?: string;
};

export const projects: Project[] = [
  {
    id: "baagupadu",
    title: "Baagupadu",
    type: "Product",
    status: "Flagship product",
    summary: "My flagship product: a multi-agent companion for self-reflection and career exploration.",
    tags: ["LangGraph", "FastAPI", "pgvector", "Next.js"],
    href: "/work/baagupadu/",
  },
  ...solutions.map<Project>((s) => ({
    id: s.slug,
    title: s.title,
    type: "Business solution",
    status: s.status,
    summary: s.summary,
    tags: s.tags,
    href: `/solutions/${s.slug}/`,
    engagement: "CyberAscent, US-based client",
  })),
  {
    id: "ai-workspace",
    title: "Sreekar AI Workspace",
    type: "Engineering",
    status: "Adaptation of open source",
    summary: "My adaptation of Markus, a self-hosted workspace where AI agents share tasks and review each other.",
    tags: ["TypeScript", "React", "Electron", "SQLite"],
    href: "/work/ai-workspace/",
  },
  {
    id: "reviewflow",
    title: "Reviewflow",
    type: "Engineering",
    status: "Self-hosted project",
    summary: "A review workspace for small teams: a submission is checked against acceptance tests, and each version keeps its own decision.",
    tags: ["Python", "FastAPI", "Docker"],
    href: "https://github.com/Sreekarreddy2005/reviewflow",
    external: true,
  },
  {
    id: "incidentguard",
    title: "IncidentGuard AI",
    type: "Engineering",
    status: "Prototype, simulated infrastructure",
    summary: "Agents investigate an incident and propose a fix, while plain Python rules decide what needs a person or is refused.",
    tags: ["LangGraph", "Pydantic", "Policy checks"],
    href: "https://github.com/Sreekarreddy2005/IncidentGuard-AI-A-Multi-Agent-System-for-Incident-Diagnosis-and-Safe-Remediation",
    external: true,
  },
  {
    id: "safecity",
    title: "SafeCity near-miss detection",
    type: "Engineering",
    status: "Research prototype",
    summary: "Tracks road users in video and estimates collision risk before contact, using camera calibration and trajectory forecasting.",
    tags: ["Computer vision", "PyTorch", "ByteTrack"],
    href: "https://github.com/Sreekarreddy2005/Predictive-Spatiotemporal-Tracking-for-Near-Miss-Detection",
    external: true,
  },
  {
    id: "investment",
    title: "Multi-agent investment analysis",
    type: "Engineering",
    status: "Educational finance prototype",
    summary: "Separate analyst agents argue the bull and bear cases from company filings before a final step writes the memo. Not investment advice.",
    tags: ["LangGraph", "RAG", "Streamlit"],
    href: "https://github.com/Sreekarreddy2005/Multi-Agent-AI-Investment-System",
    external: true,
  },
];

export const moreOnGitHub = links.repositories;
