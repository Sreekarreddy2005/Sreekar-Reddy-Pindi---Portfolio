"use client";

import { useReducer } from "react";
import { boardReducer, initialBoard } from "@/lib/board";

const label = { blocked: "Blocked", ready: "Ready to start", "in-review": "In review", revising: "Being revised", accepted: "Accepted" };

export function DependencyBoard() {
  const [board, send] = useReducer(boardReducer, undefined, initialBoard);
  return (
    <section className="demo" aria-labelledby="board-title">
      <p className="demo-label">Interactive example · Sample data</p>
      <h2 id="board-title">A market-research request, step by step</h2>
      <p>Submit both specialists’ work. Return one for revision, then accept both and watch the plan unblock.</p>
      <ul className="board">
        {board.tasks.map((t) => (
          <li key={t.id} data-status={t.status}>
            <small>{t.owner}</small>
            <h3>{t.title}</h3>
            <p><b>{label[t.status]}</b>{t.needs.length > 0 && t.status === "blocked" && " until both inputs are accepted"}</p>
            <div className="actions">
              {(t.status === "ready" || t.status === "revising") && (
                <button type="button" className="button" onClick={() => send({ type: "submit", id: t.id })}>Submit for review</button>
              )}
              {t.status === "in-review" && (
                <>
                  <button type="button" className="button button-light" onClick={() => send({ type: "revise", id: t.id })}>Request revision</button>
                  <button type="button" className="button" onClick={() => send({ type: "accept", id: t.id })}>Accept</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
      <div className="log">
        <h3>Review history</h3>
        <ol aria-live="polite">{board.history.map((h, i) => <li key={i}>{h}</li>)}</ol>
        <button type="button" className="button button-light" onClick={() => send({ type: "reset" })}>Reset</button>
      </div>
    </section>
  );
}
