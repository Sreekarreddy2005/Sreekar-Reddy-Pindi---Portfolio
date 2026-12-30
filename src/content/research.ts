/**
 * Research records. Publication details for AI Skill Mapper follow the Springer chapter page
 * (checked 30 December 2026). Titles, spellings and author order are exact.
 */
export const orcid = { id: "0009-0006-3381-0941", url: "https://orcid.org/0009-0006-3381-0941" };

export const skillMapper = {
  title: "AI Skill Mapper: A Full-Stack Intelligent System for Personalized Career Pathing and Skill Gap Analysis",
  authors: [
    { given: "Sreekar Reddy", family: "Pindi" },
    { given: "Tushar Reddy", family: "Chinnaguravagari" },
    { given: "Aayushi", family: "Jain" },
  ],
  editors: [
    { initials: "D.", family: "Cafolla" },
    { initials: "B. D. M.", family: "Chaparro Rico" },
    { initials: "M.", family: "Russo" },
    { initials: "M. A.", family: "Laribi" },
    { initials: "M.", family: "Wang" },
    { initials: "M.", family: "Gianni" },
  ],
  status: "Published conference paper",
  proceedings: "Frontiers in Robotics",
  conference: "European Conference on Robotics",
  conferenceShort: "ECoR 2026",
  series: "Lecture Notes in Computer Science",
  seriesShort: "LNCS",
  volume: "17355",
  publisher: "Springer",
  place: "Cham",
  onlineDate: "2026-12-09",
  onlineDateText: "9 December 2026",
  year: "2027",
  firstPage: "229",
  lastPage: "240",
  doi: "10.1007/978-3-032-46361-6_17",
  doiUrl: "https://doi.org/10.1007/978-3-032-46361-6_17",
  url: "https://link.springer.com/chapter/10.1007/978-3-032-46361-6_17",
  printIsbn: "978-3-032-46360-9",
  isbn: "978-3-032-46361-6",
  affiliation: "Manipal Institute of Technology Bengaluru, Manipal Academy of Higher Education, Bengaluru, Karnataka, India",
  keywords: ["Natural language processing", "Recommender systems", "Skill gap analysis", "Full stack development", "FastAPI", "React", "Career pathing"],
  presentation: "Oral presentation at ECoR 2026, Oxford, United Kingdom, December 2026.",
  summary:
    "AI Skill Mapper investigates how natural language processing and machine learning can connect existing competencies with evolving job requirements. The system analyses résumés and job descriptions, identifies skill gaps and generates personalised development pathways through an integrated recommendation architecture.",
  concepts: [
    ["Research problem", "How can AI identify the gap between an individual’s existing skills and the requirements of a target role?"],
    ["Technical approach", "Natural language processing, machine learning, résumé analysis, job-description matching and personalised learning recommendations."],
    ["Engineering contribution", "An integrated full-stack research system connecting skill assessment, gap identification and learning recommendations through FastAPI and React."],
  ],
  /** Implementation on the first author's GitHub, checked against the code. */
  code: {
    url: "https://github.com/Sreekarreddy2005/AI-SKILL-MAPPER",
    stack: ["FastAPI", "React", "spaCy", "sentence-transformers (all-MiniLM-L6-v2)", "YouTube Data API"],
    architecture:
      "Résumé and job-description parsers feed a weighted match score that uses sentence embeddings. A roadmap step orders missing skills by their prerequisites and attaches learning videos, and a React interface shows the result.",
  },
};

export const manuscripts = [
  {
    title: "Reach-ID: Discovering Latent Consequences of SQL Corrections through Validated Counterexamples",
    authors: ["Sreekar Reddy Pindi", "Aayushi Jain"],
    kind: "Research manuscript.",
    question: "Two SQL queries return the same answer today. Can a valid change to the data make them disagree?",
    method: "Search for a change the database would accept, then check that it really does make the two results differ.",
    relevance: "A corrected report query can look right on current records and still be wrong next week.",
  },
];
