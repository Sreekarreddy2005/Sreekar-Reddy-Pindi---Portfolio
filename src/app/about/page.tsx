import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { Organisations, PageHead } from "@/components/Blocks";
import { person } from "@/content/site";
import { ProfileLinks } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: "How Sreekar Reddy Pindi works: business discovery, solution design, implementation, review and measurement.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  // The photo appears automatically once originals/about.* has been added and the site rebuilt.
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/portraits/about-640.webp"));
  return (
    <>
      <PageHead crumbs={[["/", "Home"], ["/about/", "About"]]} title="I design the system and" accent="the decisions around it.">
        <p>{person.name}. {person.role}. {person.companyRole}.</p>
      </PageHead>
      <div className="wrap section about">
        {hasPhoto ? (
          <picture>
            <source type="image/avif" srcSet="/portraits/about-640.avif 640w, /portraits/about-1200.avif 1200w" sizes="(max-width: 800px) 100vw, 440px" />
            <source type="image/webp" srcSet="/portraits/about-640.webp 640w, /portraits/about-1200.webp 1200w" sizes="(max-width: 800px) 100vw, 440px" />
            <img className="about-photo" src="/portraits/about-1200.jpg" alt={`Portrait of ${person.name}`} />
          </picture>
        ) : (
          <div className="monogram" aria-hidden><span>SRP</span></div>
        )}
        <div>
          <p className="big">I’m an AI solutions architect in India and a co-founder of Baagupadu. I build AI systems for business workflows.</p>
          <p>I start by watching where work waits: a draft nobody has approved, an enquiry nobody has answered, a report nobody trusts. Then I decide what a plain rule can handle, where a model helps and where a person must still decide.</p>
          <p>I care about the unglamorous parts, because they decide whether a system is used: what happens when a step fails, who can approve what, and how anyone would know it is working.</p>
          <h2>What I work with</h2>
          <p>Agent orchestration with LangGraph, retrieval over PostgreSQL with pgvector, Python services with FastAPI, and web interfaces in TypeScript with React and Next.js.</p>
          <h2>Research and writing</h2>
          <p>I study practical questions in applied AI and databases, and write about what I learn while building. See the <Link href="/research/">research</Link> and the <Link href="/writing/">articles</Link>.</p>
          <p className="actions"><Link className="button" href="/contact/">Discuss a project</Link></p>
          <ProfileLinks />
        </div>
      </div>
      <Organisations />
    </>
  );
}
