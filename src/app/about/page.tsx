import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { Organisations, PageHead } from "@/components/Blocks";
import { person } from "@/content/site";
import { ProfileLinks } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About",
  description: "Sreekar Reddy Pindi, Enterprise AI Solutions Specialist: client engagements in India and the US, multi-agent systems, Baagupadu and published research.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  // The photo appears automatically once originals/about.* has been added and the site rebuilt.
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public/portraits/about-640.webp"));
  return (
    <>
      <PageHead crumbs={[["/", "Home"], ["/about/", "About"]]} title="I design the system and" accent="the decisions around it.">
        <p>{person.name}. {person.headline}. {person.companyRole}.</p>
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
          <p className="big">I help businesses decide what AI should do for them, and then make that decision work in software. My work sits where commercial questions meet engineering ones.</p>
          <p>Most AI projects go wrong before any model is chosen: the problem is vague, nobody owns the approval step, or the data the system needs is not there. So I begin with the business. I talk to the people who make decisions and the people who do the work, map the process as it really runs and ask what a better result would be worth.</p>
          <h2>Client work</h2>
          <p>I have worked with Indian and US-based businesses across the engagement cycle: spotting opportunities, gathering requirements, judging technical and commercial feasibility, preparing proposals, presenting and demonstrating them, discussing terms and designing the solution.</p>
          <p>For CyberAscent, a US-based cybersecurity training business, I designed an AI-assisted marketing workflow covering campaigns, publishing, search visibility, enquiry handling and analytics, and worked on it through its Wave 4 development milestone. The design choice that matters most is simple: nothing speaks for the business until a named person has approved that exact version.</p>
          <h2>Product and leadership</h2>
          <p>I am Co-Founder and Chief AI Architect at Baagupadu, a multi-agent companion for self-reflection and career exploration. I am responsible for how it plans a reply, what it remembers, which checks must happen before it speaks and which can safely run afterwards.</p>
          <h2>Engineering judgement</h2>
          <p>I use several agents only when work splits into parts that can each be checked. I work with LangGraph for orchestration, PostgreSQL with pgvector for retrieval, FastAPI for services and React and Next.js for interfaces. I care about failure handling, repeatable testing and clear approval, because those decide whether a system is trusted.</p>
          <h2>Where I can help</h2>
          <p>Marketing and content automation, search visibility, conversational AI and lead management, business analytics, knowledge and retrieval systems, decision support and custom AI products.</p>
          <h2>Research and writing</h2>
          <p>My paper on AI Skill Mapper, a system for skill gap analysis and career pathing, is published by Springer in Frontiers in Robotics (ECoR 2026). See the <Link href="/research/">research</Link> and the <Link href="/writing/">articles</Link>.</p>
          <p className="actions"><Link className="button" href="/contact/">Discuss a project</Link></p>
          <ProfileLinks />
        </div>
      </div>
      <Organisations />
    </>
  );
}
