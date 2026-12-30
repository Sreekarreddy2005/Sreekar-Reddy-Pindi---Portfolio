import { orcid, skillMapper as p } from "@/content/research";
import { links, person, siteUrl } from "@/content/site";

const me = { "@type": "Person", name: person.name, ...(siteUrl ? { "@id": `${siteUrl}/#person` } : {}) };

export const personSchema = {
  "@context": "https://schema.org",
  ...me,
  ...(siteUrl ? { url: siteUrl } : {}),
  jobTitle: person.role,
  description: person.headline,
  worksFor: { "@type": "Organization", name: person.company, url: links.baagupadu },
  knowsAbout: ["Enterprise AI solutions", "Multi-agent AI systems", "Business process automation", "Marketing automation", "Conversational AI", "Retrieval and knowledge systems"],
  email: `mailto:${person.email}`,
  identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: orcid.url },
  sameAs: [links.github, links.linkedin, links.medium, orcid.url],
};

export const paperSchema = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  "@id": p.doiUrl,
  headline: p.title,
  name: p.title,
  url: p.url,
  sameAs: [p.doiUrl],
  identifier: { "@type": "PropertyValue", propertyID: "DOI", value: p.doi },
  author: p.authors.map((a) => {
    const name = `${a.given} ${a.family}`;
    return {
      "@type": "Person",
      name,
      givenName: a.given,
      familyName: a.family,
      affiliation: { "@type": "Organization", name: "Manipal Institute of Technology Bengaluru, Manipal Academy of Higher Education" },
      ...(name === person.name ? { identifier: orcid.url, sameAs: orcid.url } : {}),
    };
  }),
  publisher: { "@type": "Organization", name: p.publisher },
  datePublished: p.onlineDate,
  copyrightYear: Number(p.year),
  pageStart: p.firstPage,
  pageEnd: p.lastPage,
  keywords: p.keywords,
  isPartOf: {
    "@type": ["PublicationVolume", "Book"],
    name: p.proceedings,
    volumeNumber: p.volume,
    isbn: [p.isbn, p.printIsbn],
    publisher: { "@type": "Organization", name: p.publisher },
    isPartOf: { "@type": "BookSeries", name: p.series },
  },
  recordedAt: { "@type": "Event", name: `${p.conference} (${p.conferenceShort})` },
};
