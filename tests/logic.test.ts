import { skillMapper } from "@/content/research";
import { apa, bibtex, endnote, ieee, ris, springer } from "@/lib/citation";
import { paperSchema } from "@/lib/schema";
import { describe, expect, it } from "vitest";
import { events, funnel } from "@/lib/analytics";
import { boardReducer, initialBoard, type BoardAction, type Board } from "@/lib/board";
import { mailto, validate } from "@/lib/brief";
import { payload } from "@/lib/send";
import { initialState, reducer, type Action, type State } from "@/lib/campaign";

const run = (actions: Action[], state: State = initialState()) => actions.reduce(reducer, state);
const board = (actions: BoardAction[], start: Board = initialBoard()) => actions.reduce(boardReducer, start);
const corrected = "Join our two-day Cloud Fundamentals workshop with guided labs.";

describe("campaign approval", () => {
  it("will not approve a draft with an unsupported promise", () => {
    expect(run([{ type: "approve" }]).drafts.linkedin.status).toBe("draft");
  });

  it("invalidates approval when the draft is edited", () => {
    const approved = run([{ type: "return" }, { type: "edit", text: corrected }, { type: "approve" }]);
    expect(approved.drafts.linkedin.approvedVersion).toBe(2);
    const edited = run([{ type: "edit", text: corrected + " Now." }], approved);
    expect(edited.drafts.linkedin).toMatchObject({ status: "draft", approvedVersion: null, version: 3 });
    expect(run([{ type: "schedule" }], edited)).toBe(edited);
  });

  it("ignores a second approve or schedule click", () => {
    const approved = run([{ type: "edit", text: corrected }, { type: "approve" }]);
    expect(reducer(approved, { type: "approve" })).toBe(approved);
    const done = run([{ type: "schedule" }, { type: "schedule" }], approved);
    expect(done.drafts.linkedin.status).toBe("scheduled");
    expect(reducer(done, { type: "schedule" })).toBe(done);
  });

  it("keeps the approval after a failed step so it can be retried", () => {
    const failed = run([{ type: "edit", text: corrected }, { type: "approve" }, { type: "schedule" }]);
    expect(failed.drafts.linkedin).toMatchObject({ status: "scheduling-failed", approvedVersion: 1 });
  });

  it("keeps channels independent", () => {
    const s = run([{ type: "select", channel: "instagram" }, { type: "approve" }]);
    expect(s.drafts.instagram.status).toBe("approved");
    expect(s.drafts.linkedin.status).toBe("draft");
  });
});

describe("dependency board", () => {
  it("blocks the plan until both reviews are accepted", () => {
    const one = board([{ type: "submit", id: "sizing" }, { type: "accept", id: "sizing" }]);
    expect(one.tasks[2].status).toBe("blocked");
    expect(boardReducer(one, { type: "submit", id: "plan" })).toBe(one);
    const submitted = board([{ type: "submit", id: "scan" }, { type: "revise", id: "scan" }], one);
    expect(submitted.tasks[2].status).toBe("blocked");
    const both = board([{ type: "submit", id: "scan" }, { type: "accept", id: "scan" }], submitted);
    expect(both.tasks[2].status).toBe("ready");
  });
});

describe("attribution and enquiry", () => {
  it("counts a resent event once", () => {
    const raw = funnel(events, "All", false);
    const clean = funnel(events, "All", true);
    expect(raw.request).toBeGreaterThan(clean.request);
    expect(clean).toEqual({ visit: 145, request: 35, sale: 10 });
  });

  it("encodes the email draft and validates input", () => {
    const e = { kind: "Research" as const, name: "A & B", email: "a@example.com", workflow: "We copy rows by hand every Friday." };
    expect(mailto("me@example.com", e)).toContain("subject=Research%20enquiry%20from%20A%20%26%20B");
    expect(validate(e)).toEqual({});
    expect(Object.keys(validate({ ...e, name: "", email: "x", workflow: "" }))).toEqual(["name", "email", "workflow"]);
  });
});

describe("publication record", () => {
  const names = ["Sreekar Reddy", "Tushar Reddy", "Aayushi"];

  it("keeps the author order and spellings in every export", () => {
    for (const text of [bibtex(), ris(), endnote()]) {
      const at = ["Pindi, Sreekar Reddy", "Chinnaguravagari, Tushar Reddy", "Jain, Aayushi"].map((n) => text.indexOf(n));
      expect(at.every((i) => i >= 0)).toBe(true);
      expect([...at].sort((a, b) => a - b)).toEqual(at);
    }
    expect(skillMapper.authors.map((a) => a.given)).toEqual(names);
  });

  it("produces the Springer wording", () => {
    expect(springer()).toMatch(/^Pindi, S\.R\., Chinnaguravagari, T\.R\., Jain, A\. \(2027\)\. AI Skill Mapper/);
    expect(springer()).toContain("vol 17355. Springer, Cham. https://doi.org/10.1007/978-3-032-46361-6_17");
  });

  it("formats APA and IEEE", () => {
    expect(apa()).toContain("Pindi, S. R., Chinnaguravagari, T. R., & Jain, A. (2027)");
    expect(ieee()).toContain("S. R. Pindi, T. R. Chinnaguravagari, and A. Jain");
    expect(ieee()).toContain("pp. 229–240, doi: 10.1007/978-3-032-46361-6_17.");
  });

  it("writes well-formed BibTeX, RIS and EndNote", () => {
    const bib = bibtex();
    expect(bib.startsWith("@inproceedings{")).toBe(true);
    expect([...bib].filter((c) => c === "{").length).toBe([...bib].filter((c) => c === "}").length);
    expect(bib).toContain("pages = {229--240}");
    const lines = ris().replace(/\r\n$/, "").split("\r\n");
    expect(lines[0]).toBe("TY  - CPAPER");
    expect(lines.at(-1)).toBe("ER  - ");
    expect(lines.every((l) => /^[A-Z][A-Z0-9]  - /.test(l))).toBe(true);
    expect(endnote().trimEnd().split("\r\n").every((l) => /^%[0A-Z@] /.test(l))).toBe(true);
  });

  it("gives the ORCID iD to the first author only", () => {
    const withId = paperSchema.author.filter((a) => "identifier" in a);
    expect(withId.map((a) => a.name)).toEqual(["Sreekar Reddy Pindi"]);
  });
});

describe("contact delivery", () => {
  const enquiry = { kind: "Research" as const, name: " Asha ", email: " asha@example.com ", workflow: "First line.\n\nSecond paragraph." };
  const body = payload("key", enquiry, false, new Date("2026-12-30T08:27:00Z"));

  it("sends each detail in its own field, in reading order", () => {
    expect(Object.keys(body).slice(5)).toEqual(["Enquiry Type", "Full Name", "Email Address", "Enquiry Message", "Submitted On"]);
    expect(body["Enquiry Message"]).toBe("First line.\n\nSecond paragraph.");
  });

  it("sets the reply address, subject and Indian time", () => {
    expect(body).toMatchObject({ replyto: "asha@example.com", subject: "New Research Enquiry | Sreekar Portfolio | Asha" });
    expect(body["Submitted On"]).toMatch(/30 December 2026.*1:57.*IST/);
  });
});
