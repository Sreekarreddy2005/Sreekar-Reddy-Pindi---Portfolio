/** Synthetic events for the attribution example. */
export type Stage = "visit" | "request" | "sale";
export type Source = "LinkedIn" | "Search" | "Email" | "Unknown";
export type Event = { id: string; person: string; source: Source; stage: Stage };

function build(): Event[] {
  const plan: [Source, number, number, number][] = [
    ["LinkedIn", 40, 9, 2],
    ["Search", 62, 14, 4],
    ["Email", 18, 7, 3],
    ["Unknown", 25, 5, 1],
  ];
  const events: Event[] = [];
  for (const [source, visits, requests, sales] of plan) {
    for (let i = 0; i < visits; i++) {
      const person = `${source}-${i}`;
      events.push({ id: `${person}-visit`, person, source, stage: "visit" });
      if (i < requests) events.push({ id: `${person}-request`, person, source, stage: "request" });
      if (i < sales) events.push({ id: `${person}-sale`, person, source, stage: "sale" });
      // Every seventh request is sent twice, as happens when a form is resubmitted.
      if (i < requests && i % 7 === 0) events.push({ id: `${person}-request`, person, source, stage: "request" });
    }
  }
  return events;
}

export const events = build();

export function funnel(list: Event[], source: Source | "All", dedupe: boolean) {
  const picked = list.filter((e) => source === "All" || e.source === source);
  const count = (stage: Stage) => {
    const rows = picked.filter((e) => e.stage === stage);
    return dedupe ? new Set(rows.map((e) => e.id)).size : rows.length;
  };
  return { visit: count("visit"), request: count("request"), sale: count("sale") };
}
