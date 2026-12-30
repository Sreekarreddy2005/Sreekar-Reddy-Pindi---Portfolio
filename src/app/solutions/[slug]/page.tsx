import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { PageHead } from "@/components/Blocks";
import { SolutionDemo } from "@/components/SolutionDemo";
import { bySlug, engagement, solutions } from "@/content/solutions";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = bySlug((await params).slug);
  return s ? { title: s.title, description: s.summary, alternates: { canonical: `/solutions/${s.slug}/` } } : {};
}

export default async function Page({ params }: Props) {
  const s = bySlug((await params).slug);
  if (!s) notFound();
  const i = solutions.indexOf(s);
  const prev = solutions[(i + solutions.length - 1) % solutions.length];
  const next = solutions[(i + 1) % solutions.length];

  return (
    <article>
      <PageHead crumbs={[["/", "Home"], ["/solutions/", "Solutions"], [`/solutions/${s.slug}/`, s.short]]} title={s.title}>
        <p>{s.summary}</p>
      </PageHead>
      <div className="wrap">
        <dl className="facts">
          <div><dt>My role</dt><dd>{s.role}</dd></div>
          <div><dt>Status</dt><dd>{s.status}, sample data</dd></div>
          <div><dt>Part of</dt><dd><Link href="/work/#engagement">{engagement.client} marketing workflow</Link></dd></div>
          <div><dt>Area</dt><dd>{s.category}</dd></div>
          <div><dt>Client context</dt><dd>{engagement.context}</dd></div>
        </dl>

        <section className="case split"><h2>The business problem</h2><div><p className="big">{s.problem}</p><p><strong>Who feels it:</strong> {s.affected}</p><p><strong>Business value:</strong> {s.value}</p></div></section>

        <SolutionDemo slug={s.slug} />

        <section className="case split"><h2>What I designed</h2><ul>{s.designed.map((d) => <li key={d}>{d}</li>)}</ul></section>
        <section className="case">
          <h2>How the work flows</h2>
          <ol className="map">{s.map.map((m) => <li key={m}>{m}</li>)}</ol>
        </section>
        <section className="case split">
          <h2>A decision worth explaining</h2>
          <dl className="record">
            <div><dt>Chosen</dt><dd>{s.decision.chose}</dd></div>
            <div><dt>Rejected</dt><dd>{s.decision.rejected}</dd></div>
            <div><dt>Trade-off</dt><dd>{s.decision.tradeoff}</dd></div>
          </dl>
        </section>
        <section className="case split">
          <h2>What I would measure</h2>
          <div><ul>{s.measure.map((m) => <li key={m}>{m}</li>)}</ul><p>Each is compared with the current process over the same period. No results are claimed here.</p></div>
        </section>
        {s.results && <section className="case split"><h2>Measured results</h2><ul>{s.results.map((r) => <li key={r}>{r}</li>)}</ul></section>}
        <details className="tech">
          <summary>Technical view: proposed reliability and scale</summary>
          <ul>{[...s.technical, s.scale].map((t) => <li key={t}>{t}</li>)}</ul>
        </details>

        <div className="cta">
          <h2>Have a similar <em>{s.enquiry}</em> problem?</h2>
          <Link className="button" href="/contact/">Discuss this workflow</Link>
        </div>
        <nav className="pager" aria-label="Other solutions">
          <Link href={`/solutions/${prev.slug}/`}><FiArrowLeft aria-hidden /> {prev.short}</Link>
          <Link href="/solutions/">All solutions</Link>
          <Link href={`/solutions/${next.slug}/`}>{next.short} <FiArrowRight aria-hidden /></Link>
        </nav>
      </div>
    </article>
  );
}
