import { skillMapper as p } from "@/content/research";

const initials = (given: string) => given.split(" ").map((n) => `${n[0]}.`);
const pages = `${p.firstPage}–${p.lastPage}`;

/** The wording shown under "Cite this paper" on the Springer chapter page. */
export function springer() {
  const authors = p.authors.map((a) => `${a.family}, ${initials(a.given).join("")}`).join(", ");
  const editors = p.editors.map((e) => `${e.family}, ${e.initials.replaceAll(" ", "")}`).join(", ");
  return `${authors} (${p.year}). ${p.title}. In: ${editors} (eds) ${p.proceedings}. ${p.conferenceShort}. ${p.series}, vol ${p.volume}. ${p.publisher}, ${p.place}. ${p.doiUrl}`;
}

export function apa() {
  const names = p.authors.map((a) => `${a.family}, ${initials(a.given).join(" ")}`);
  const authors = `${names.slice(0, -1).join(", ")}, & ${names.at(-1)}`;
  const eds = p.editors.map((e) => `${e.initials} ${e.family}`);
  const editors = `${eds.slice(0, -1).join(", ")}, & ${eds.at(-1)}`;
  return `${authors} (${p.year}). ${p.title}. In ${editors} (Eds.), ${p.proceedings}: ${p.conferenceShort} (${p.series}, Vol. ${p.volume}, pp. ${pages}). ${p.publisher}. ${p.doiUrl}`;
}

export function ieee() {
  const names = p.authors.map((a) => `${initials(a.given).join(" ")} ${a.family}`);
  const authors = `${names.slice(0, -1).join(", ")}, and ${names.at(-1)}`;
  const first = p.editors[0];
  return `${authors}, “${p.title},” in ${p.proceedings} (${p.conferenceShort}), ${first.initials} ${first.family} et al., Eds., ${p.series}, vol. ${p.volume}. ${p.place}: ${p.publisher}, ${p.year}, pp. ${pages}, doi: ${p.doi}.`;
}

export function bibtex() {
  const fields: [string, string][] = [
    ["author", p.authors.map((a) => `${a.family}, ${a.given}`).join(" and ")],
    ["editor", p.editors.map((e) => `${e.family}, ${e.initials}`).join(" and ")],
    ["title", `{${p.title}}`],
    ["booktitle", p.proceedings],
    ["series", p.series],
    ["volume", p.volume],
    ["year", p.year],
    ["publisher", p.publisher],
    ["address", p.place],
    ["pages", `${p.firstPage}--${p.lastPage}`],
    ["doi", p.doi],
    ["isbn", p.isbn],
    ["url", p.url],
  ];
  return `@inproceedings{Pindi${p.year}SkillMapper,\n${fields.map(([k, v]) => `  ${k} = {${v}}`).join(",\n")}\n}\n`;
}

export function ris() {
  const rows: [string, string][] = [
    ["TY", "CPAPER"],
    ...p.authors.map((a): [string, string] => ["AU", `${a.family}, ${a.given}`]),
    ...p.editors.map((e): [string, string] => ["ED", `${e.family}, ${e.initials}`]),
    ["TI", p.title],
    ["T2", p.proceedings],
    ["T3", p.series],
    ["VL", p.volume],
    ["PY", p.year],
    ["DA", p.onlineDate.replaceAll("-", "/")],
    ["SP", p.firstPage],
    ["EP", p.lastPage],
    ["PB", p.publisher],
    ["CY", p.place],
    ["SN", p.isbn],
    ["DO", p.doi],
    ["UR", p.url],
  ];
  return `${rows.map(([k, v]) => `${k}  - ${v}`).join("\r\n")}\r\nER  - \r\n`;
}

export function endnote() {
  const rows: [string, string][] = [
    ["0", "Conference Paper"],
    ...p.authors.map((a): [string, string] => ["A", `${a.family}, ${a.given}`]),
    ...p.editors.map((e): [string, string] => ["E", `${e.family}, ${e.initials}`]),
    ["T", p.title],
    ["B", p.proceedings],
    ["S", p.series],
    ["V", p.volume],
    ["D", p.year],
    ["P", `${p.firstPage}-${p.lastPage}`],
    ["I", p.publisher],
    ["C", p.place],
    ["@", p.isbn],
    ["R", p.doi],
    ["U", p.url],
  ];
  return `${rows.map(([k, v]) => `%${k} ${v}`).join("\r\n")}\r\n`;
}

export const downloads = [
  { label: "Download BibTeX", short: "bib", file: "ai-skill-mapper.bib", type: "application/x-bibtex", make: bibtex },
  { label: "Download RIS", short: "ris", file: "ai-skill-mapper.ris", type: "application/x-research-info-systems", make: ris },
  { label: "Download EndNote", short: "enw", file: "ai-skill-mapper.enw", type: "application/x-endnote-refer", make: endnote },
];

export const dataUrl = (type: string, text: string) => `data:${type};charset=utf-8,${encodeURIComponent(text)}`;
