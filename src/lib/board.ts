/** Dependency board: the plan stays blocked until both of its inputs are accepted. */
export type TaskId = "sizing" | "scan" | "plan";
export type TaskStatus = "blocked" | "ready" | "in-review" | "revising" | "accepted";
export type Task = { id: TaskId; title: string; owner: string; needs: TaskId[]; status: TaskStatus };
export type Board = { tasks: Task[]; history: string[] };

export const initialBoard = (): Board => ({
  tasks: [
    { id: "sizing", title: "Market sizing", owner: "Research specialist", needs: [], status: "ready" },
    { id: "scan", title: "Competitor scan", owner: "Analysis specialist", needs: [], status: "ready" },
    { id: "plan", title: "Go-to-market plan", owner: "Planning lead", needs: ["sizing", "scan"], status: "blocked" },
  ],
  history: ["Request received: research a market and propose a plan."],
});

export type BoardAction = { type: "submit" | "revise" | "accept"; id: TaskId } | { type: "reset" };

const from: Record<"submit" | "revise" | "accept", TaskStatus[]> = {
  submit: ["ready", "revising"],
  revise: ["in-review"],
  accept: ["in-review"],
};
const to = { submit: "in-review", revise: "revising", accept: "accepted" } as const;
const verb = { submit: "submitted for review", revise: "returned for revision", accept: "accepted" };

export function boardReducer(board: Board, action: BoardAction): Board {
  if (action.type === "reset") return initialBoard();
  const task = board.tasks.find((t) => t.id === action.id);
  if (!task || !from[action.type].includes(task.status)) return board;

  const history = [...board.history, `${task.title} ${verb[action.type]}.`];
  let tasks = board.tasks.map((t) => (t.id === task.id ? { ...t, status: to[action.type] as TaskStatus } : t));
  const accepted = new Set(tasks.filter((t) => t.status === "accepted").map((t) => t.id));
  tasks = tasks.map((t) => {
    if (t.status !== "blocked" || !t.needs.every((n) => accepted.has(n))) return t;
    history.push(`${t.title} unblocked: both inputs accepted.`);
    return { ...t, status: "ready" };
  });
  return { tasks, history };
}
