"use client";

import Link from "next/link";
import { useReducer, useState } from "react";
import { brief, flaggedPhrase, initialState, isFlagged, names, nextAction, reducer, type Channel } from "@/lib/campaign";
import { solutions } from "@/content/solutions";

const statusText = {
  draft: "Waiting for review",
  returned: "Returned to writer",
  approved: "Approved",
  "scheduling-failed": "Scheduling failed",
  scheduled: "Scheduled (simulated)",
};

export function Campaign() {
  const [state, send] = useReducer(reducer, undefined, initialState);
  const [view, setView] = useState<"marketer" | "system">("marketer");
  const draft = state.drafts[state.channel];
  const flagged = isFlagged(draft.text);
  const canSchedule = draft.status === "approved" || draft.status === "scheduling-failed";

  return (
    <section className="demo" aria-labelledby="walk-title">
      <div className="demo-head">
        <div>
          <p className="demo-label">Interactive example · Sample data</p>
          <h2 id="walk-title">Walk through a campaign</h2>
        </div>
        <div className="switch" role="group" aria-label="View">
          {(["marketer", "system"] as const).map((v) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
              {v === "marketer" ? "Marketer’s view" : "System view"}
            </button>
          ))}
        </div>
      </div>
      <p className="demo-brief"><strong>The brief.</strong> {brief}</p>

      <div className="demo-grid">
        <div>
          <div className="switch" role="group" aria-label="Channel">
            {(Object.keys(names) as Channel[]).map((c) => (
              <button key={c} type="button" aria-pressed={state.channel === c} onClick={() => send({ type: "select", channel: c })}>
                {names[c]} draft
              </button>
            ))}
          </div>

          {view === "marketer" ? (
            <>
              <label className="field">
                <span>{names[state.channel]} post, version {draft.version}</span>
                <textarea rows={4} value={draft.text} onChange={(e) => send({ type: "edit", text: e.target.value })} />
              </label>
              {flagged && (
                <p className="warn">
                  “{flaggedPhrase}” is not supported by the brief.{" "}
                  <button type="button" className="text-button"
                    onClick={() => send({ type: "edit", text: draft.text.replace(` and ${flaggedPhrase}`, "") })}>
                    Remove the phrase
                  </button>
                </p>
              )}
              <div className="actions">
                <button type="button" className="button button-light" onClick={() => send({ type: "return" })} disabled={draft.status !== "draft"}>Return draft</button>
                <button type="button" className="button" onClick={() => send({ type: "approve" })} disabled={draft.status !== "draft" || flagged || !draft.text.trim()}>Approve version {draft.version}</button>
                <button type="button" className="button" onClick={() => send({ type: "schedule" })} disabled={!canSchedule}>
                  {draft.status === "scheduling-failed" ? "Retry scheduling" : "Schedule"}
                </button>
              </div>
            </>
          ) : (
            <dl className="record">
              <div><dt>Channel</dt><dd>{state.channel}</dd></div>
              <div><dt>Current version</dt><dd>{draft.version}</dd></div>
              <div><dt>Approved version</dt><dd>{draft.approvedVersion ?? "none"}</dd></div>
              <div><dt>State</dt><dd>{draft.status}</dd></div>
              <div><dt>Policy check</dt><dd>{flagged ? "unsupported claim" : "no known issue"}</dd></div>
              <div><dt>May publish</dt><dd>{draft.approvedVersion === draft.version ? "yes" : "no"}</dd></div>
            </dl>
          )}
          <p className="status" role="status"><b>{statusText[draft.status]}.</b> {nextAction(state)}</p>
        </div>

        <div className="log">
          <h3>Activity log</h3>
          <ol>{state.log.map((entry, i) => <li key={i}>{entry}</li>)}</ol>
          <button type="button" className="button button-light" onClick={() => send({ type: "reset" })}>Reset</button>
        </div>
      </div>

      <p className="demo-links">
        The same review rule runs through: {solutions.map((s) => <Link key={s.slug} href={`/solutions/${s.slug}/`}>{s.short}</Link>)}
      </p>
    </section>
  );
}
