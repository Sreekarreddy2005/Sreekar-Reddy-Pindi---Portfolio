import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { decisions, offers, organisations, process_ } from "@/content/site";
import { solutions } from "@/content/solutions";
import type { articles } from "@/content/writing";

export function PageHead({ crumbs, title, accent, children }: { crumbs: [string, string][]; title: string; accent?: string; children: React.ReactNode }) {
  return (
    <header className="page-head wrap">
      <nav aria-label="Breadcrumb">
        <ol className="crumbs">{crumbs.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ol>
      </nav>
      <h1>{title} {accent && <em>{accent}</em>}</h1>
      <div className="lede">{children}</div>
    </header>
  );
}

export function SolutionIndex({ heading = "h2" }: { heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <ol className="index">
      {solutions.map((s) => (
        <li key={s.slug}>
          <Link href={`/solutions/${s.slug}/`}>
            <H>{s.title}</H>
            <p>{s.summary}</p>
            <span className="chip">{s.status}</span>
            <FiArrowUpRight aria-hidden />
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function Organisations() {
  return (
    <section className="section wrap split" aria-labelledby="orgs">
      <h2 id="orgs" className="display">Organisations I’ve <em>worked with</em></h2>
      <div>
        <ul className="orgs">{organisations.map((o) => <li key={o.name}>{o.name}{o.detail && <span>{o.detail}</span>}</li>)}</ul>
        <p>My work with these organisations has covered both sides of a project: identifying opportunities, client communication and requirement gathering, feasibility and proposals, presentations, commercial discussions and closure, then solution design and the technical decisions behind it.</p>
      </div>
    </section>
  );
}

export function Consulting() {
  return (
    <section className="section tint" id="consulting" aria-labelledby="ways">
      <div className="wrap">
        <h2 id="ways" className="display">Three ways to <em>work with me</em></h2>
        <ul className="offers">
          {offers.map((o) => (
            <li key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.buyer}</p>
              <p><strong>You get:</strong> {o.deliverable}</p>
              <Link className="button button-light" href="/contact/">{o.action}</Link>
            </li>
          ))}
        </ul>
        <h3 className="sub">How a piece of work runs</h3>
        <ol className="steps">{process_.map((p) => <li key={p.step}><h4>{p.step}</h4><p>{p.detail}</p></li>)}</ol>
        <h3 className="sub">Rule, single model or several agents?</h3>
        <dl className="decisions">
          {decisions.map((d) => (
            <div key={d.choice}><dt>{d.choice}</dt><dd><strong>{d.when}</strong> {d.example}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Art({ kind }: { kind: (typeof articles)[number]["art"] }) {
  const shapes = {
    harness: <><rect x="30" y="35" width="90" height="34" rx="6" /><rect x="200" y="35" width="90" height="34" rx="6" /><rect x="115" y="115" width="90" height="34" rx="6" /><path d="M75 69v24h85v22M245 69v24h-85" /></>,
    split: <><circle cx="60" cy="90" r="24" /><path d="M84 90h55M139 90l45-45h55M139 90h100M139 90l45 45h55" /><circle cx="256" cy="45" r="14" /><circle cx="256" cy="90" r="14" /><circle cx="256" cy="135" r="14" /></>,
    test: <><path d="M40 90h70M150 90h55M245 90h40" /><circle cx="130" cy="90" r="20" /><path d="M121 90l7 7 12-14" /><circle cx="225" cy="90" r="20" /><path d="M218 83l14 14M232 83l-14 14" /></>,
    rerank: <><rect x="70" y="35" width="180" height="26" rx="5" className="fill" /><rect x="70" y="77" width="140" height="26" rx="5" /><rect x="70" y="119" width="105" height="26" rx="5" /></>,
    parallax: <><path d="M20 140h280M50 45l220 95M50 45l160 95" /><rect x="190" y="90" width="70" height="35" rx="8" /><circle cx="50" cy="45" r="9" /></>,
    distil: <><path d="M45 35h230l-90 70v45h-50v-45z" /><circle cx="160" cy="160" r="7" className="fill" /></>,
  };
  return <svg className="art" viewBox="0 0 320 180" aria-hidden focusable="false">{shapes[kind]}</svg>;
}

export function Articles({ items, heading = "h3" }: { items: typeof articles; heading?: "h2" | "h3" }) {
  const H = heading;
  return (
    <ul className="articles">
      {items.map((a) => (
        <li key={a.url}>
          <a href={a.url} target="_blank" rel="noreferrer">
            <span className="cover">
              {a.cover ? (
                <picture>
                  <source type="image/avif" srcSet={`/covers/${a.cover}-640.avif 640w, /covers/${a.cover}-1280.avif 1280w`} sizes="(max-width: 700px) 100vw, 360px" />
                  <img src={`/covers/${a.cover}-1280.webp`} srcSet={`/covers/${a.cover}-640.webp 640w, /covers/${a.cover}-1280.webp 1280w`}
                    sizes="(max-width: 700px) 100vw, 360px" width={1280} height={720} loading="lazy" alt="" />
                </picture>
              ) : (
                <Art kind={a.art} />
              )}
            </span>
            <p className="meta">{a.date}</p>
            <H>{a.title}</H>
            <p>{a.description}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
