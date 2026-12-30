"use client";

import { useState } from "react";
import { events, funnel, type Source } from "@/lib/analytics";
import type { Solution } from "@/content/solutions";

const Switch = <T extends string>({ label, options, value, set }: { label: string; options: readonly (readonly [T, string])[]; value: T; set: (v: T) => void }) => (
  <div className="switch" role="group" aria-label={label}>
    {options.map(([v, text]) => <button key={v} type="button" aria-pressed={value === v} onClick={() => set(v)}>{text}</button>)}
  </div>
);

function Social() {
  const [returned, setReturned] = useState<"none" | "linkedin" | "instagram">("none");
  const cards = [
    ["linkedin", "LinkedIn", "A two-day Cloud Fundamentals workshop with guided labs, for people starting out. See the outline and dates."],
    ["instagram", "Instagram", "Day one: the basics. Day two: build it yourself. Cloud Fundamentals, with guided labs."],
  ] as const;
  return (
    <>
      <p>One brief, two previews. Ask for a revision on one and watch the other stay as it is.</p>
      <div className="v-cols">
        {cards.map(([id, name, text]) => (
          <div className="v-card" key={id}>
            <small>{name}</small><p>{text}</p>
            <b data-tone={returned === id ? "warn" : undefined} role="status">{returned === id ? "Revision requested: name the audience first" : "Waiting for review"}</b>
            <button type="button" className="button button-light" onClick={() => setReturned(returned === id ? "none" : id)}>
              {returned === id ? "Withdraw request" : `Request ${name} revision`}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

function Editorial() {
  const [missing, setMissing] = useState(true);
  const [choice, setChoice] = useState<"publish" | "hold" | null>(null);
  return (
    <>
      <div className="v-cols">
        <div className="v-card">
          <small>Outline</small>
          <ol><li>What “the cloud” means</li><li>Three services a beginner meets</li><li>A first exercise</li></ol>
        </div>
        <div className="v-card">
          <small>Source review</small>
          <p>“The workshop has guided labs.” <b data-tone="ok">Course outline</b></p>
          <p>“Most beginners finish in two days.” <b data-tone={missing ? "warn" : "ok"}>{missing ? "No source" : "Sentence removed"}</b></p>
          <button type="button" className="button button-light" onClick={() => { setMissing(!missing); setChoice(null); }}>
            {missing ? "Remove unsupported sentence" : "Restore the sentence"}
          </button>
        </div>
      </div>
      <div className="v-card">
        <small>Metadata preview</small>
        <p className="serp">Cloud basics for beginners: a first exercise</p>
        <p>What the cloud is, three services you will meet, and one exercise to try.</p>
      </div>
      <div className="actions">
        <button type="button" className="button" disabled={missing} onClick={() => setChoice("publish")}>Publish</button>
        <button type="button" className="button button-light" onClick={() => setChoice("hold")}>Hold for writer</button>
      </div>
      <p className="status" role="status">
        {choice === "publish" ? "Marked for publication (simulated)." : choice === "hold" ? "Held. The writer sees why." : missing ? "Publish is blocked until every claim has a source or is removed." : "Ready for a decision."}
      </p>
    </>
  );
}

function Search() {
  const [v, set] = useState<"before" | "after">("before");
  const after = v === "after";
  return (
    <>
      <Switch label="Page version" options={[["before", "Previous version"], ["after", "Editorial repair"]]} value={v} set={set} />
      <div className="v-card">
        <small>example-training.test/cloud-course</small>
        <p className="serp">{after ? "Cloud Fundamentals: a two-day beginner workshop" : "Cloud Course | Cloud Course"}</p>
        <p>{after ? "Two days of guided labs for people new to cloud. No earlier experience needed." : "No description provided."}</p>
        <p><strong>Will I get a job?</strong> {after ? "The workshop teaches cloud basics. It does not include placement support." : "Yes, our learners are in high demand."}</p>
      </div>
      <table className="table">
        <caption>Three kinds of signal, reported separately</caption>
        <thead><tr><th>Signal</th><th>What it shows</th><th>This version</th></tr></thead>
        <tbody>
          <tr><td>Technical checks</td><td>Description, duplicate topic, sourced answer</td><td>{after ? "3 of 3 pass" : "0 of 3 pass"}</td></tr>
          <tr><td>Search impressions</td><td>How often the page appears in results</td><td>Measured after release</td></tr>
          <tr><td>Sampled AI mentions</td><td>Whether a fixed set of questions names the page</td><td>Sampled after release</td></tr>
        </tbody>
      </table>
    </>
  );
}

function Enquiry() {
  const [kind, set] = useState<"individual" | "team">("individual");
  const team = kind === "team";
  const questions = team
    ? ["How many people would attend?", "What should they be able to do afterwards?", "May a colleague contact you about dates and pricing?"]
    : ["Have you used any cloud service before?", "Which dates could you attend?", "May we send you one follow-up message?"];
  return (
    <>
      <Switch label="Enquiry type" options={[["individual", "Individual enquiry"], ["team", "Team enquiry"]]} value={kind} set={set} />
      <div className="v-cols">
        <div className="v-card"><small>Questions asked</small><ol>{questions.map((q) => <li key={q}>{q}</li>)}</ol></div>
        <div className="v-card">
          <small>Handoff summary (fictional contact)</small>
          <p>{team ? "Asha, training lead. Six people. Wants hands-on basics next month. Asked about a group price." : "Ravi, final-year student. New to cloud. Free on weekends. Agreed to one follow-up."}</p>
          <b data-tone="warn">{team ? "Price question: a person replies" : "Unsure about laptop needs: a person confirms"}</b>
        </div>
      </div>
      <p className="status">Illustration only. No message is sent.</p>
    </>
  );
}

function Analytics() {
  const [source, setSource] = useState<Source | "All">("All");
  const [dedupe, setDedupe] = useState(true);
  const f = funnel(events, source, dedupe);
  const rows = [["Visit", f.visit], ["Enquiry", f.request], ["Confirmed sale", f.sale]] as const;
  return (
    <>
      <div className="filters">
        <label>Source{" "}
          <select value={source} onChange={(e) => setSource(e.target.value as Source | "All")}>
            {["All", "LinkedIn", "Search", "Email", "Unknown"].map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <label><input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} /> Count resent events once</label>
      </div>
      <table className="table funnel">
        <caption>Synthetic campaign funnel</caption>
        <thead><tr><th>Stage</th><th>Count</th><th>Share of visits</th></tr></thead>
        <tbody>
          {rows.map(([name, n]) => {
            const share = f.visit ? Math.round((n / f.visit) * 100) : 0;
            return <tr key={name}><td>{name}</td><td>{n}</td><td><span style={{ width: `${share}%` }} />{share}%</td></tr>;
          })}
        </tbody>
      </table>
      <p className="status" role="status">
        {source === "Unknown" ? "These have no recorded source. They stay unknown instead of being shared out among channels." : dedupe ? "An enquiry is not a sale. Only a person’s confirmation moves it to the last row." : "Resent events are now counted twice, so enquiries look better than they were."}
      </p>
    </>
  );
}

const demos: Record<Solution["slug"], () => React.ReactNode> = {
  "social-campaigns": Social,
  "editorial-automation": Editorial,
  "search-visibility": Search,
  "enquiry-routing": Enquiry,
  "marketing-analytics": Analytics,
};

export function SolutionDemo({ slug }: { slug: Solution["slug"] }) {
  const Demo = demos[slug];
  return (
    <section className="demo" aria-label="Interactive example">
      <p className="demo-label">Interactive example · Sample data</p>
      <Demo />
    </section>
  );
}
