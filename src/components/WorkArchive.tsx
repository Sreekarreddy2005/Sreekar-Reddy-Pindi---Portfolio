"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects, type ProjectType } from "@/content/projects";

const filters: ("All" | ProjectType)[] = ["All", "Business solution", "Product", "Engineering"];

export function WorkArchive() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = projects.filter((p) => filter === "All" || p.type === filter);
  return (
    <>
      <div className="switch" role="group" aria-label="Filter projects">
        {filters.map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <p className="sr-only" role="status">{shown.length} projects shown</p>
      <ul className="archive">
        {shown.map((p) => (
          <li key={p.id}>
            <p className="meta">{p.engagement ?? p.type}<span>{p.status}</span></p>
            <h3>
              {p.external
                ? <a href={p.href} target="_blank" rel="noreferrer">{p.title}<FiArrowUpRight aria-hidden /></a>
                : <Link href={p.href}>{p.title}</Link>}
            </h3>
            <p>{p.summary}</p>
            <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </li>
        ))}
      </ul>
    </>
  );
}
