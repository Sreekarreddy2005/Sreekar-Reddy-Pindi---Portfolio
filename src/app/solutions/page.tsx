import type { Metadata } from "next";
import { Consulting, PageHead, SolutionIndex } from "@/components/Blocks";
import { Campaign } from "@/components/Campaign";
import { Contact } from "@/components/Contact";
import { engagement, sharedLayer } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Enterprise AI business solutions",
  description: "AI marketing automation designed for a US-based client: campaigns, content, search visibility, lead qualification and attribution.",
  alternates: { canonical: "/solutions/" },
};

export default function Solutions() {
  return (
    <>
      <PageHead crumbs={[["/", "Home"], ["/solutions/", "Solutions"]]} title="Business solutions that keep" accent="a person in charge.">
        <p>{engagement.statement} {engagement.milestone}</p>
        <p>{engagement.note}</p>
      </PageHead>
      <div className="wrap">
        <SolutionIndex />
        <Campaign />
        <section className="section" aria-labelledby="layer">
          <h2 id="layer" className="display">What links them: <em>approval and orchestration</em></h2>
          <p className="lede">These are design choices for the shared layer, not a sixth project or a report of a live system.</p>
          <ul className="offers">{sharedLayer.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
        </section>
      </div>
      <Consulting />
      <Contact />
    </>
  );
}
