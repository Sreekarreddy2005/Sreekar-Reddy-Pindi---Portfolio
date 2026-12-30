import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/Blocks";
import { WorkArchive } from "@/components/WorkArchive";
import { moreOnGitHub } from "@/content/projects";
import { engagement } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Work",
  description: "Business solutions, products and engineering experiments, with the status of each.",
  alternates: { canonical: "/work/" },
};

export default function Work() {
  return (
    <>
      <PageHead crumbs={[["/", "Home"], ["/work/", "Work"]]} title="Work, with" accent="its status attached.">
        <p>Business solutions first, then the product and engineering projects behind them.</p>
      </PageHead>
      <div className="wrap section">
        <aside className="engagement" id="engagement">
          <p className="meta">{engagement.client} engagement</p>
          <h2>{engagement.title}</h2>
          <p>{engagement.statement} {engagement.milestone} {engagement.note}</p>
          <p><Link href="/solutions/">See the walk-through and the five stories</Link></p>
        </aside>
        <h2 className="sr-only">All projects</h2>
        <WorkArchive />
        <p><a className="button button-light" href={moreOnGitHub} target="_blank" rel="noreferrer">More on GitHub</a></p>
      </div>
    </>
  );
}
