"use client";

import { useState } from "react";
import { turnNodes } from "@/content/baagupadu";

export function TurnDiagram() {
  const [id, setId] = useState("planner");
  const node = turnNodes.find((n) => n.id === id)!;
  const button = (nodeId: string) => {
    const n = turnNodes.find((x) => x.id === nodeId)!;
    return (
      <button type="button" className="node" aria-pressed={id === n.id} aria-controls="node-detail" onClick={() => setId(n.id)}>
        {n.name}
      </button>
    );
  };

  return (
    <section className="demo" id="architecture" aria-labelledby="turn-title">
      <h2 id="turn-title">Inside one conversation turn</h2>
      <p>Choose a step. The example is fictional: someone deciding on a first engineering project.</p>
      <div className="turn">
        <div>
          <ol className="lane" aria-label="Before the reply, in order">
            <li>{button("guard")}</li>
            <li>{button("planner")}<span className="revise">Plan rejected? A gentle fallback plan replaces it.</span></li>
            <li>{button("search")}</li>
            <li>{button("executor")}</li>
            <li className="sent">Reply sent to the person</li>
          </ol>
          <div className="branch">
            <p>Then, in the background</p>
            <ul aria-label="After the reply, separately">
              <li>{button("extractor")}</li>
              <li>{button("evaluator")}</li>
            </ul>
          </div>
        </div>
        <div className="detail" id="node-detail" aria-live="polite">
          <h3>{node.name}</h3>
          <p>{node.plain}</p>
          <dl>
            <div><dt>Input</dt><dd>{node.input}</dd></div>
            <div><dt>Decision</dt><dd>{node.decision}</dd></div>
            <div><dt>Output</dt><dd>{node.output}</dd></div>
            <div><dt>One way it fails</dt><dd>{node.failure}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
