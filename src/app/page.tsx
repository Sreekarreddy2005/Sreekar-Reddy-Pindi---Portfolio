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
import { solutions } from "@/content/solutions";
import { articles } from "@/content/writing";

export default function Home() {
  const engineering = projects.filter((p) => p.type === "Engineering");
  const proof = [
    ["/solutions/", "CyberAscent", `Marketing operations, ${solutions.length} solution stories`],
    ["/work/baagupadu/", "Baagupadu", "Multi-agent product"],
    ["/work/ai-workspace/", "AI Workspace", "Task orchestration"],
    ["/research/", "Research", "Applied AI and databases"],
  ];
  return (
    <>
      <Hero />

      <section className="statement" id="statement" aria-labelledby="statement-title">
        <div className="wrap">
          <p className="badge"><span aria-hidden />{person.role} · Co-founder, {person.company}</p>
          <div className="statement-grid">
            <div>
              <h2 id="statement-title">I build AI systems around <em>the way your team works.</em></h2>
              <p>I work with founders and operations teams to find where work gets stuck. Then I build the software that moves it forward, from a marketing brief awaiting approval to an enquiry that needs a human reply.</p>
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
          <p>Five parts of one marketing workflow. Each can be taken on separately.</p>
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
          <p className="big">I’m an AI solutions architect in India. I design AI solutions for businesses, starting with how the work is really done and ending with a system the team can use and check.</p>
          <p>My strength is turning a business problem into an architecture. I study the workflow, the people in it, the data it depends on and the points where work stalls, repeats or goes wrong. Then I decide what each step needs: a simple rule, a single model, several agents working together, or a person’s judgement.</p>
          <p>I approach every solution like an audit. I ask what happens today, who approves what, what happens when a step fails and how anyone would know the result is correct. Those questions shape the design before any code is written, and I keep asking them while I build.</p>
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
