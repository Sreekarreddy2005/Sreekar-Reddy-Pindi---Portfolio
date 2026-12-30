import type { Metadata } from "next";
import { Articles, PageHead } from "@/components/Blocks";
import { links } from "@/content/site";
import { articles } from "@/content/writing";

export const metadata: Metadata = {
  title: "Writing",
  description: "Six articles on multi-agent systems, testing, conversation design and computer vision.",
  alternates: { canonical: "/writing/" },
};

export default function Writing() {
  return (
    <>
      <PageHead crumbs={[["/", "Home"], ["/writing/", "Writing"]]} title="Notes from" accent="building these systems.">
        <p>Six articles on Medium. <a href={links.medium} target="_blank" rel="noreferrer">All writing on Medium</a></p>
      </PageHead>
      <div className="wrap section"><Articles items={articles} heading="h2" /></div>
    </>
  );
}
