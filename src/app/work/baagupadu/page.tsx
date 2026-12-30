import { FaGithub } from "react-icons/fa6";
import { IconLink } from "@/components/Icons";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/Blocks";
import { TurnDiagram } from "@/components/TurnDiagram";
import { stack } from "@/content/baagupadu";
import { links } from "@/content/site";
import { articles } from "@/content/writing";

export const metadata: Metadata = {
  title: "Baagupadu",
  description: "A multi-agent companion for self-reflection and career exploration, and what happens inside one conversation turn.",
  alternates: { canonical: "/work/baagupadu/" },
};

export default function Baagupadu() {
  return (
    <article>
      <PageHead crumbs={[["/", "Home"], ["/work/", "Work"], ["/work/baagupadu/", "Baagupadu"]]} title="Baagupadu" accent="బాగుపడు">
        <p>A multi-agent companion for self-reflection and career exploration.</p>
        <div className="actions">
          <a className="button" href="#architecture">Explore the architecture</a>
          <a className="button button-light" href={links.baagupadu} target="_blank" rel="noreferrer">Product site</a>
          <IconLink href={links.baagupaduRepo} label="View source code"><FaGithub aria-hidden /></IconLink>
        </div>
      </PageHead>
      <div className="wrap">
        <dl className="facts">
          <div><dt>My role</dt><dd>Co-Founder and Chief AI Architect</dd></div>
          <div><dt>Status</dt><dd>Product, public site</dd></div>
          <div><dt>Companion</dt><dd>Sahayam</dd></div>
          <div><dt>Area</dt><dd>Self-reflection and careers</dd></div>
        </dl>
        <section className="case split">
          <h2>The problem</h2>
          <div>
            <p className="big">People unsure about their direction often get advice before anyone has understood them.</p>
            <p>Sahayam aims to listen first. That means holding a coherent conversation while separately deciding what to ask, what to remember and when to reconsider a response. It is a companion for reflection, not a clinical or counselling service.</p>
          </div>
        </section>
        <TurnDiagram />
        <section className="case split">
          <h2>How it is built</h2>
          <dl className="record">{stack.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </section>
        <section className="case split">
          <h2>A decision worth explaining</h2>
          <dl className="record">
            <div><dt>Chosen</dt><dd>Screen the message and review the plan before replying. Score the reply afterwards.</dd></div>
            <div><dt>Rejected</dt><dd>Making every check, including quality scoring, block the reply.</dd></div>
            <div><dt>Trade-off</dt><dd>The person gets an answer sooner. A background score can only improve later turns or the next release; it cannot recall a reply.</dd></div>
          </dl>
        </section>
        <section className="case split">
          <h2>How I would test it</h2>
          <ul>
            <li>Replay fictional conversations and check that rejected plans never reach the reply.</li>
            <li>Ask reviewers whether replies follow from what was actually said.</li>
            <li>Track response time with and without each blocking step.</li>
          </ul>
        </section>
        <section className="case split">
          <h2>Related experiments</h2>
          <div>
            <p>These articles describe experiments. They are not necessarily how the current product is configured.</p>
            <ul>{articles.filter((a) => a.art === "rerank" || a.art === "distil").map((a) => <li key={a.url}><a href={a.url} target="_blank" rel="noreferrer">{a.title}</a></li>)}</ul>
          </div>
        </section>
        <div className="cta"><h2>Building something <em>conversational?</em></h2><Link className="button" href="/contact/">Discuss a collaboration</Link></div>
        <nav className="pager" aria-label="More work"><Link href="/work/">All work</Link><Link href="/work/ai-workspace/">Next: AI Workspace</Link></nav>
      </div>
    </article>
  );
}
