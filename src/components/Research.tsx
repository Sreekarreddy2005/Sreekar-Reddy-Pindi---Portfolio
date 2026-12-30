import { FiBookOpen, FiDownload, FiFileText } from "react-icons/fi";
import { FaGithub } from "react-icons/fa6";
import { SiDoi } from "react-icons/si";
import { manuscripts, orcid, skillMapper as p } from "@/content/research";
import { person } from "@/content/site";
import { bibtex, dataUrl, downloads } from "@/lib/citation";
import { CiteButton, CopyButton } from "./Citation";
import { IconLink, OrcidMark } from "./Icons";

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div><dt>{label}</dt><dd>{children}</dd></div>
);

function Published({ heading, full }: { heading: "h2" | "h3"; full: boolean }) {
  const H = heading;
  return (
    <li className="paper paper-published">
      <p className="meta"><span className="status-published">Published</span> {p.publisher} · {p.conferenceShort} · {p.seriesShort} {p.volume}</p>
      <H><a href={p.url} target="_blank" rel="noreferrer">{p.title}</a></H>
      <p className="authors">
        {p.authors.map((a, i) => {
          const name = `${a.given} ${a.family}`;
          const me = name === person.name;
          return (
            <span key={name}>
              {me ? <strong>{name}</strong> : name}
              {me && (
                <a className="orcid-inline tip" href={orcid.url} target="_blank" rel="noreferrer" aria-label={`View ORCID profile of ${name}`} data-tip="View ORCID profile">
                  <OrcidMark size={16} />
                </a>
              )}
              {i < p.authors.length - 1 && ", "}
            </span>
          );
        })}
      </p>
      <p className="role">First and corresponding author: {person.name}</p>
      <p className="summary">{p.summary}</p>
      <dl>
        {p.concepts.map(([label, text]) => <Row key={label} label={label}>{text}</Row>)}
      </dl>
      <p className="milestone">{p.presentation}</p>
      <div className="icon-row">
        <IconLink href={p.url} label="View on Springer"><FiBookOpen aria-hidden /></IconLink>
        <IconLink href={p.doiUrl} label="Open DOI"><SiDoi aria-hidden /></IconLink>
        <CiteButton />
        <a className="round tip" href={dataUrl(downloads[0].type, bibtex())} download={downloads[0].file} aria-label="Download BibTeX" data-tip="Download BibTeX"><FiFileText aria-hidden /></a>
        <a className="round tip" href={dataUrl(downloads[1].type, downloads[1].make())} download={downloads[1].file} aria-label="Download RIS" data-tip="Download RIS"><FiDownload aria-hidden /></a>
        <IconLink href={p.code.url} label="View source code"><FaGithub aria-hidden /></IconLink>
      </div>
      {full && (
        <details className="tech">
          <summary>Publication details and implementation</summary>
          <dl className="record">
            <Row label="Type">{p.status}</Row>
            <Row label="Proceedings">{p.proceedings}</Row>
            <Row label="Conference">{p.conference} ({p.conferenceShort})</Row>
            <Row label="Series and volume">{p.series} ({p.seriesShort}), {p.volume}</Row>
            <Row label="Publisher">{p.publisher}, {p.place}</Row>
            <Row label="First online">{p.onlineDateText}</Row>
            <Row label="Citation year">{p.year}</Row>
            <Row label="Pages">{p.firstPage}–{p.lastPage}</Row>
            <Row label="DOI"><span className="doi"><a href={p.doiUrl} target="_blank" rel="noreferrer">{p.doi}</a><CopyButton text={p.doi} label="Copy DOI" /></span></Row>
            <Row label="Print ISBN">{p.printIsbn}</Row>
            <Row label="Electronic ISBN">{p.isbn}</Row>
            <Row label="Affiliation">{p.affiliation}</Row>
            <Row label="Keywords">{p.keywords.join(", ")}</Row>
            <Row label="Implementation">{p.code.architecture}</Row>
            <Row label="Stack in the code">{p.code.stack.join(", ")}</Row>
          </dl>
        </details>
      )}
    </li>
  );
}

export function ResearchList({ heading = "h3", full = false }: { heading?: "h2" | "h3"; full?: boolean }) {
  const H = heading;
  return (
    <ul className="papers" data-reveal="rule">
      <Published heading={heading} full={full} />
      {manuscripts.map((r) => (
        <li className="paper" key={r.title}>
          <p className="meta">{r.kind}</p>
          <H>{r.title}</H>
          <p className="authors">{r.authors.join(", ")}</p>
          <dl>
            <Row label="Question">{r.question}</Row>
            <Row label="Method">{r.method}</Row>
            <Row label="Why it matters">{r.relevance}</Row>
          </dl>
        </li>
      ))}
    </ul>
  );
}
