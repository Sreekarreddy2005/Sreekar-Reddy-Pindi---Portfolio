import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { Articles, Consulting, Organisations, SolutionIndex } from "@/components/Blocks";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { ResearchList } from "@/components/Research";
import { IconLink } from "@/components/Icons";
import { FaGithub } from "react-icons/fa6";
import { Showcase } from "@/components/Showcase";
import { TornEdge } from "@/components/TornEdge";
import { projects } from "@/content/projects";
import { links, person } from "@/content/site";
import { articles } from "@/content/writing";

export default function Home() {
  const engineering = projects.filter((p) => p.type === "Engineering");
  const proof = [
    ["/solutions/", "US client engagement", "Marketing automation for CyberAscent"],
    ["/work/baagupadu/", "Baagupadu", "My multi-agent product"],
    ["/work/ai-workspace/", "AI Workspace", "Multi-agent task orchestration"],
    ["/research/", "Published research", "Springer, LNCS 17355"],
  ];
  return (
    <>
      <Hero />

      <section className="statement" id="statement" aria-labelledby="statement-title">
        <div className="wrap">
          <p className="badge"><span aria-hidden />{person.headline}</p>
          <div className="statement-grid">
            <div>
              <h2 id="statement-title">I build AI systems around <em>the way your team works.</em></h2>
              <p>I help founders, business owners and technology leaders in India and the United States decide where AI is worth using, then design the system and see it built. From a campaign awaiting approval to an enquiry that needs a human reply, I start with how the work runs today.</p>
            </div>
            <div className="statement-actions">
              <Link className="button" href="/solutions/">Explore business solutions <FiArrowUpRight aria-hidden /></Link>
              <Link className="button button-light" href="/contact/">Discuss a project</Link>
            </div>
          </div>
          <ul className="proof">
            {proof.map(([href, title, text]) => (
              <li key={href}><Link href={href}><strong>{title}</strong><span>{text}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <TornEdge className="to-tint" />

      <Showcase />

      <section className="section wrap" aria-labelledby="solutions-title">
        <div className="section-head">
          <h2 id="solutions-title" className="display">Business solutions, <em>one step at a time.</em></h2>
          <p>Five solutions from one marketing automation engagement for a US-based client. Each can be adopted on its own.</p>
        </div>
        <SolutionIndex heading="h3" />
      </section>

      <section className="product" aria-labelledby="product-title">
        <div className="wrap split">
          <div>
            <p className="meta">Flagship product</p>
            <h2 id="product-title" className="display">Baagupadu <span lang="te">బాగుపడు</span></h2>
            <p className="product-line">A multi-agent companion for self-reflection and career exploration.</p>
          </div>
          <div>
            <p>Its companion, Sahayam, has to keep a conversation coherent while separately deciding what to ask, what to remember and when to reconsider a reply. I am Co-Founder and Chief AI Architect.</p>
            <ol className="product-flow" aria-label="One conversation turn">
              {["Safety check", "Plan and self-review", "Lookup if needed", "Reply", "Learn and score later"].map((s) => <li key={s}>{s}</li>)}
            </ol>
            <div className="actions">
              <Link className="button button-lime" href="/work/baagupadu/#architecture">Explore the architecture</Link>
              <a className="button button-ghost" href={links.baagupadu} target="_blank" rel="noreferrer">Product site <FiArrowUpRight aria-hidden /></a>
              <IconLink href={links.baagupaduRepo} label="View Baagupadu source code" className="on-deep"><FaGithub aria-hidden /></IconLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="eng-title">
        <div className="section-head">
          <h2 id="eng-title" className="display">Engineering <em>archive</em></h2>
          <p><Link href="/work/">See all work</Link> or <a href={links.repositories} target="_blank" rel="noreferrer">browse more on GitHub</a>.</p>
        </div>
        <ul className="rows">
          {engineering.map((p) => (
            <li key={p.id}>
              <h3>{p.external ? <a href={p.href} target="_blank" rel="noreferrer">{p.title} <FiArrowUpRight aria-hidden /></a> : <Link href={p.href}>{p.title}</Link>}</h3>
              <p>{p.summary}</p>
              <span className="chip">{p.status}</span>
            </li>
          ))}
        </ul>
      </section>

      <Organisations />
      <Consulting />

      <section className="section wrap" aria-labelledby="research-title">
        <div className="section-head">
          <h2 id="research-title" className="display">Research <em>questions</em></h2>
          <p><Link href="/research/">Read about the research</Link></p>
        </div>
        <ResearchList />
      </section>

      <section className="section wrap" aria-labelledby="writing-title">
        <div className="section-head">
          <h2 id="writing-title" className="display">How I <em>think it through</em></h2>
          <p><Link href="/writing/">All six articles</Link> · <a href={links.medium} target="_blank" rel="noreferrer">All writing on Medium</a></p>
        </div>
        <Articles items={articles.filter((a) => a.home)} />
      </section>

      <section className="section wrap split" aria-labelledby="about-title">
        <div>
          <h2 id="about-title" className="display">About <em>me</em></h2>
          <img className="about-me-photo" src="/portraits/me-960.webp" srcSet="/portraits/me-480.webp 480w, /portraits/me-960.webp 960w"
            sizes="(max-width: 900px) 320px, 360px" width={960} height={1200} loading="lazy" alt={`Portrait of ${person.name}`} />
        </div>
        <div>
          <p className="big">I’m an Enterprise AI Solutions Specialist, an entrepreneur and a published researcher. I work out where AI belongs in a business, design the system around it and take ownership of building it properly.</p>
          <p>I have worked with Indian and US-based businesses, from first conversations and requirements through proposals, presentations and commercial discussions to solution design. For CyberAscent, a US cybersecurity training business, I designed a marketing workflow in which AI prepares the drafts and a person approves them before anything is published.</p>
          <p>As Co-Founder and Chief AI Architect at Baagupadu, I am responsible for the AI architecture of a multi-agent product. The same questions guide my client work: what a model should decide, what a plain rule should, where a person must stay in charge and how the system recovers when a step fails.</p>
          <dl className="decisions about-method">
            <div><dt>Audit the business</dt><dd>Map the current process and find the delays, manual hand-offs, risks and missing information.</dd></div>
            <div><dt>Review the opportunity</dt><dd>Check where AI would genuinely help, where ordinary software is enough and what should stay with a person.</dd></div>
            <div><dt>Design the architecture</dt><dd>Define the components, data flow, integrations, review points and ways to recover from failure.</dd></div>
            <div><dt>Build and verify</dt><dd>Develop a focused first version, test it on real examples and compare it with the old way of working before extending it.</dd></div>
          </dl>
          <p><Link className="button button-light" href="/about/">More about how I work</Link></p>
        </div>
      </section>

      <Contact />
    </>
  );
}
