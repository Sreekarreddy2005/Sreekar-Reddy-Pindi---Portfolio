import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/Blocks";
import { DependencyBoard } from "@/components/DependencyBoard";
import { articles } from "@/content/writing";

export const metadata: Metadata = {
  title: "Sreekar AI Workspace",
  description: "Coordinating an AI team around a shared goal: task dependencies, review and revision.",
  alternates: { canonical: "/work/ai-workspace/" },
};

const repo = "https://github.com/Sreekarreddy2005/Sreekar-AI-Workspace";

export default function Workspace() {
  return (
    <article>
      <PageHead crumbs={[["/", "Home"], ["/work/", "Work"], ["/work/ai-workspace/", "AI Workspace"]]} title="Coordinating an AI team around" accent="a shared goal.">
        <p>Sreekar AI Workspace is my adaptation of <a href="https://github.com/markus-global/markus" target="_blank" rel="noreferrer">Markus</a>, an open-source platform by Markus Contributors, used under the Apache-2.0 licence.</p>
        <div className="actions"><a className="button button-light" href={repo} target="_blank" rel="noreferrer">View my repository</a></div>
      </PageHead>
      <div className="wrap">
        <dl className="facts">
          <div><dt>My contribution</dt><dd>Rebranding, local owner sign-in as the main login, and runtime configuration</dd></div>
          <div><dt>Core platform</dt><dd>Markus Contributors</dd></div>
          <div><dt>Licence</dt><dd>Apache-2.0</dd></div>
          <div><dt>Runs as</dt><dd>Self-hosted web and desktop app</dd></div>
        </dl>
        <section className="case split">
          <h2>The problem</h2>
          <div>
            <p className="big">A research request is several jobs. One prompt does them all at once and grades its own answer.</p>
            <p>Running several prompts in parallel is faster but has no order. A dependency says the plan must not start until the research it relies on has passed review.</p>
          </div>
        </section>
        <DependencyBoard />
        <section className="case split">
          <h2>What the platform provides</h2>
          <div>
            <p>According to the project documentation: a TypeScript runtime, a React dashboard, an Electron desktop app, SQLite storage, REST and WebSocket interfaces, memory, a choice of model providers and peer review of deliverables.</p>
          </div>
        </section>
        <section className="case split">
          <h2>A design choice in this workflow</h2>
          <dl className="record">
            <div><dt>Chosen</dt><dd>Gate dependent work on accepted reviews.</dd></div>
            <div><dt>Rejected</dt><dd>Start the plan on unreviewed drafts to save time.</dd></div>
            <div><dt>Trade-off</dt><dd>The last step waits for the slowest review. It never builds on work that was sent back.</dd></div>
          </dl>
        </section>
        <p>Related writing: <a href={articles[2].url} target="_blank" rel="noreferrer">{articles[2].title}</a></p>
        <div className="cta"><h2>Need work handed between <em>people and agents?</em></h2><Link className="button" href="/contact/">Discuss your workflow</Link></div>
        <nav className="pager" aria-label="More work"><Link href="/work/baagupadu/">Previous: Baagupadu</Link><Link href="/work/">All work</Link></nav>
      </div>
    </article>
  );
}
