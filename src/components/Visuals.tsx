/** Original interface illustrations with invented data. They are not client screenshots. */
const Frame = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="frame">
    <div className="frame-bar"><span>{title}</span><span className="frame-note">Illustration, sample data</span></div>
    <div className="frame-body">{children}</div>
  </div>
);

const Row = ({ label, state, tone }: { label: string; state: string; tone?: "ok" | "warn" }) => (
  <div className="v-row"><span>{label}</span><b data-tone={tone}>{state}</b></div>
);

export function Visual({ name }: { name: string }) {
  switch (name) {
    case "campaign":
      return (
        <Frame title="Cloud Fundamentals campaign">
          <div className="v-cols">
            <div className="v-card"><small>LinkedIn, version 2</small><p>Join our two-day workshop with guided labs.</p><b data-tone="ok">Approved</b></div>
            <div className="v-card"><small>Instagram, version 1</small><p>New to cloud? Two days, plain explanations.</p><b data-tone="warn">Waiting for review</b></div>
          </div>
          <Row label="Brief" state="Agreed" tone="ok" />
          <Row label="Scheduling" state="Needs approval" />
        </Frame>
      );
    case "baagupadu":
      return (
        <Frame title="Inside one conversation turn">
          <div className="v-flow">
            {["Safety check", "Planner", "Lookup", "Executor"].map((n) => <span key={n}>{n}</span>)}
          </div>
          <div className="v-branch">
            <small>After the reply is sent</small>
            <div className="v-flow"><span>Extractor</span><span>Quality evaluator</span></div>
          </div>
        </Frame>
      );
    case "workspace":
      return (
        <Frame title="Research request">
          <Row label="Market sizing" state="Accepted" tone="ok" />
          <Row label="Competitor scan" state="Revision requested" tone="warn" />
          <Row label="Go-to-market plan" state="Blocked by one input" />
          <p className="v-foot">The plan starts when both inputs are accepted.</p>
        </Frame>
      );
    case "enquiry":
      return (
        <Frame title="Handoff summary">
          <div className="v-bubble">We are a team of six and want the cloud workshop next month.</div>
          <div className="v-bubble v-reply">Thanks. Should a colleague contact you about dates and pricing?</div>
          <Row label="Type" state="Team enquiry" />
          <Row label="Pricing question" state="For a person" tone="warn" />
        </Frame>
      );
    default:
      return (
        <Frame title="Page check">
          <Row label="Page description" state="Missing" tone="warn" />
          <Row label="Topic overlaps another page" state="Merge" tone="warn" />
          <Row label="Answer has a source" state="Yes" tone="ok" />
          <div className="v-compare"><p><small>Before</small>Our course is the best.</p><p><small>After</small>A two-day course with guided labs.</p></div>
        </Frame>
      );
  }
}
