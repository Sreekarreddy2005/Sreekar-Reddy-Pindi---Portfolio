/** Deterministic state for the "Walk through a campaign" example. No network, no AI. */
export type Channel = "linkedin" | "instagram";
export type Status = "draft" | "returned" | "approved" | "scheduling-failed" | "scheduled";

export type Draft = { text: string; version: number; status: Status; approvedVersion: number | null };
export type State = { channel: Channel; drafts: Record<Channel, Draft>; attempts: number; log: string[] };

export const brief =
  "Northwind Skills Lab (an invented training provider) is running a two-day Cloud Fundamentals workshop for beginners. It includes guided labs. It does not include placement support.";

export const flaggedPhrase = "guaranteed job placement";

const texts: Record<Channel, string> = {
  linkedin:
    "Starting with cloud? Join our two-day Cloud Fundamentals workshop with guided labs and guaranteed job placement.",
  instagram: "New to cloud? Two days, guided labs, plain explanations. Cloud Fundamentals workshop.",
};

export const names: Record<Channel, string> = { linkedin: "LinkedIn", instagram: "Instagram" };

const fresh = (channel: Channel): Draft => ({ text: texts[channel], version: 1, status: "draft", approvedVersion: null });

export const initialState = (): State => ({
  channel: "linkedin",
  drafts: { linkedin: fresh("linkedin"), instagram: fresh("instagram") },
  attempts: 0,
  log: ["Brief recorded. Two drafts suggested."],
});

export const isFlagged = (text: string) => text.toLowerCase().includes(flaggedPhrase);

export type Action =
  | { type: "select"; channel: Channel }
  | { type: "return" }
  | { type: "edit"; text: string }
  | { type: "approve" }
  | { type: "schedule" }
  | { type: "reset" };

export function reducer(state: State, action: Action): State {
  if (action.type === "reset") return initialState();
  if (action.type === "select") return { ...state, channel: action.channel };

  const draft = state.drafts[state.channel];
  const label = names[state.channel];
  const update = (next: Partial<Draft>, entry: string, extra: Partial<State> = {}): State => ({
    ...state,
    ...extra,
    drafts: { ...state.drafts, [state.channel]: { ...draft, ...next } },
    log: [...state.log, entry],
  });

  switch (action.type) {
    case "return":
      if (draft.status !== "draft") return state;
      return update({ status: "returned" }, `${label} v${draft.version} returned to the writer.`);
    case "edit": {
      if (action.text === draft.text) return state;
      // The first keystroke after a decision starts a new version; later keystrokes stay in it.
      if (draft.status === "draft") return update({ text: action.text }, `${label} v${draft.version} edited.`, {
        log: state.log,
      });
      const voided = draft.approvedVersion !== null ? " Earlier approval no longer applies." : "";
      return update(
        { text: action.text, version: draft.version + 1, status: "draft", approvedVersion: null },
        `${label} v${draft.version + 1} started.${voided}`,
      );
    }
    case "approve":
      if (draft.status !== "draft" || isFlagged(draft.text) || !draft.text.trim()) return state;
      return update({ status: "approved", approvedVersion: draft.version }, `${label} v${draft.version} approved.`);
    case "schedule": {
      const ready = draft.status === "approved" || draft.status === "scheduling-failed";
      if (!ready || draft.approvedVersion !== draft.version) return state;
      // The first attempt fails on purpose so the retry can be tried.
      if (state.attempts === 0)
        return update({ status: "scheduling-failed" }, `Scheduling ${label} v${draft.version} failed. Approval kept.`, {
          attempts: 1,
        });
      return update({ status: "scheduled" }, `${label} v${draft.version} scheduled (simulated).`, {
        attempts: state.attempts + 1,
      });
    }
  }
}

export function nextAction(state: State): string {
  const draft = state.drafts[state.channel];
  if (draft.status === "scheduled") return "Done. Reset, or try the other channel.";
  if (draft.status === "scheduling-failed") return "Retry scheduling. The approval still stands.";
  if (draft.status === "approved") return "Schedule the approved version.";
  if (draft.status === "returned") return "Edit the draft to make a new version.";
  if (isFlagged(draft.text)) return "Return the draft, or remove the unsupported promise.";
  if (!draft.text.trim()) return "Write the draft before approving it.";
  return "Read the draft against the brief, then approve it.";
}
