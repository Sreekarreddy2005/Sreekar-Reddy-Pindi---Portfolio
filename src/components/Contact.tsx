"use client";

import { useEffect, useRef, useState } from "react";
import { formKey, person } from "@/content/site";
import { ProfileLinks } from "./Icons";
import { briefText, enquiryKinds, mailto, validate, type Enquiry } from "@/lib/brief";
import { sendEnquiry } from "@/lib/send";

const blank: Enquiry = { kind: "Business solution", name: "", email: "", workflow: "" };

export function Contact({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const [e, setE] = useState<Enquiry>(blank);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "failed">("idle");
  /** What the service accepted, kept only in memory for the confirmation. */
  const [sent, setSent] = useState<Enquiry | null>(null);
  const done = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const restart = useRef(false);

  useEffect(() => {
    if (sent) done.current?.focus();
    else if (restart.current) {
      restart.current = false;
      form.current?.querySelector<HTMLInputElement>("#name")?.focus();
    }
  }, [sent]);

  const another = () => {
    restart.current = true;
    setE(blank);
    setErrors({});
    setMessage("");
    setSent(null);
  };
  const busy = useRef(false);
  const trap = useRef<HTMLInputElement>(null);

  const send = async () => {
    if (busy.current || !check()) return;
    busy.current = true;
    setState("sending");
    setMessage("Sending your message…");
    const submitted = { ...e, name: e.name.trim(), email: e.email.trim(), workflow: e.workflow.trim() };
    const ok = await sendEnquiry(formKey, submitted, trap.current?.checked ?? false);
    busy.current = false;
    if (ok) {
      setSent(submitted);
      setState("idle");
      setMessage("");
    } else {
      setState("failed");
      setMessage(`Your message was not sent. Try again, or email ${person.email}. Your text is still here.`);
    }
  };

  const check = () => {
    const found = validate(e);
    setErrors(found);
    setMessage(Object.keys(found).length ? "Please fix the fields marked above." : "");
    return Object.keys(found).length === 0;
  };

  const copy = async () => {
    if (!check()) return;
    try {
      await navigator.clipboard.writeText(`To: ${person.email}\n${briefText(e)}`);
      setMessage("Brief copied. Paste it into your email or a LinkedIn message.");
    } catch {
      setMessage(`Copying was blocked. Select your text and send it to ${person.email}.`);
    }
  };

  const field = (key: "name" | "email" | "workflow", label: string, hint?: string) => {
    const props = {
      id: key,
      readOnly: state === "sending",
      value: e[key],
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `${key}-error` : undefined,
      onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setE({ ...e, [key]: ev.target.value });
        if (state === "failed") {
          setState("idle");
          setMessage("");
        }
      },
    };
    return (
      <div className="field">
        <label htmlFor={key}>{label}</label>
        {key === "workflow"
          ? <textarea rows={5} placeholder={hint} {...props} />
          : <input type={key === "email" ? "email" : "text"} autoComplete={key} {...props} />}
        {errors[key] && <p className="error" id={`${key}-error`}>{errors[key]}</p>}
      </div>
    );
  };

  return (
    <section className="contact section wrap" id="contact" aria-labelledby="contact-title">
      <div>
        <Heading id="contact-title" className="display">Which part of your business still depends on <em>someone chasing the next step?</em></Heading>
        <p>Tell me the business problem: what happens today, where it stalls and what a good result would look like. I work with clients in India and abroad.</p>
        <dl className="identity">
          <div><dt>Name</dt><dd>{person.name}</dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${person.email}`}>{person.email}</a></dd></div>
          <div><dt>Elsewhere</dt><dd><ProfileLinks /></dd></div>
        </dl>
      </div>
      <form ref={form} noValidate onSubmit={(ev) => {
        ev.preventDefault();
        void send();
      }}>
        {sent ? (
          <div className="sent-card">
            <h3 ref={done} tabIndex={-1}>Message sent successfully.</h3>
            <dl className="identity">
              <div><dt>Enquiry</dt><dd>{sent.kind}</dd></div>
              <div><dt>Name</dt><dd>{sent.name}</dd></div>
              <div><dt>Email</dt><dd>{sent.email}</dd></div>
            </dl>
            <details>
              <summary>View submitted message</summary>
              <p className="sent-message">{sent.workflow}</p>
            </details>
            <div className="actions">
              <button type="button" className="button" onClick={another}>Send another enquiry</button>
            </div>
          </div>
        ) : (
          <>
            {/* Hidden from people. A ticked box marks an automated submission. */}
            <input ref={trap} type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden style={{ display: "none" }} />
            <fieldset disabled={state === "sending"}>
              <legend>What is this about?</legend>
              <div className="switch">
                {enquiryKinds.map((k) => (
                  <label key={k} data-on={e.kind === k}>
                    <input type="radio" name="kind" checked={e.kind === k} onChange={() => setE({ ...e, kind: k })} />{k}
                  </label>
                ))}
              </div>
            </fieldset>
            {field("name", "Your name")}
            {field("email", "Your email")}
            {field("workflow", "Tell me about your requirement", "Describe your business challenge, project idea, collaboration opportunity or research requirement.")}
            <div className="actions">
              <button type="submit" className="button" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
              <button type="button" className="button button-light" onClick={copy}>Copy brief</button>
            </div>
            <p className={`status${state === "failed" ? " warn" : ""}`} role="status">
              {message || "Your message is emailed to me through Web3Forms. Please leave out confidential data."}
            </p>
            {state === "failed" && <p className="status"><a href={mailto(person.email, e)}>Open an email draft instead</a></p>}
          </>
        )}
      </form>
    </section>
  );
}
