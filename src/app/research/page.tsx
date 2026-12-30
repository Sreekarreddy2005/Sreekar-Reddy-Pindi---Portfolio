import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/Blocks";
import { ResearchList } from "@/components/Research";
import { ProfileLinks } from "@/components/Icons";
import { paperSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Research",
  description: "Applied AI and database research: the published AI Skill Mapper paper on skill gap analysis, and testing SQL corrections.",
  alternates: { canonical: "/research/" },
};

export default function Research() {
  return (
    <>
      <PageHead crumbs={[["/", "Home"], ["/research/", "Research"]]} title="Research that starts with" accent="a practical question.">
        <p>One published conference paper and one manuscript in applied AI and databases.</p>
      </PageHead>
      <div className="wrap section">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(paperSchema) }} />
        <ResearchList heading="h2" full />
        <ProfileLinks className="research-profiles" />
        <div className="cta"><h2>Working on a <em>related question?</em></h2><Link className="button" href="/contact/">Talk about research</Link></div>
      </div>
    </>
  );
}
