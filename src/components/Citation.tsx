"use client";

import { useRef, useState } from "react";
import { FiCopy, FiCheck, FiDownload, FiX } from "react-icons/fi";
import { FaQuoteRight } from "react-icons/fa6";
import { apa, bibtex, dataUrl, downloads, ieee, springer } from "@/lib/citation";

const formats = [
  { id: "springer", label: "Springer", text: springer },
  { id: "apa", label: "APA", text: apa },
  { id: "ieee", label: "IEEE", text: ieee },
  { id: "bibtex", label: "BibTeX", text: bibtex },
];

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"" | "done" | "failed">("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState(""), 2200);
  };
  return (
    <>
      <button type="button" className="round tip" onClick={copy} aria-label={label} data-tip={state === "done" ? "Copied" : label}>
        {state === "done" ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      </button>
      <span className="sr-only" role="status">{state === "done" ? "Copied to clipboard" : state === "failed" ? "Copying failed. Select the text instead." : ""}</span>
    </>
  );
}

export function CiteButton() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [id, setId] = useState("springer");
  const [closing, setClosing] = useState(false);
  const format = formats.find((f) => f.id === id)!;
  const text = format.text();

  const close = () => {
    const d = dialog.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    setClosing(true);
    setTimeout(() => {
      d.close();
      setClosing(false);
    }, 180);
  };

  return (
    <>
      <button type="button" className="round tip" aria-label="Copy citation" data-tip="Copy citation" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <FaQuoteRight aria-hidden />
      </button>
      <dialog ref={dialog} className={`cite${closing ? " is-closing" : ""}`} aria-labelledby="cite-title"
        onCancel={(e) => { e.preventDefault(); close(); }}
        onClick={(e) => { if (e.target === dialog.current) close(); }}>
        <div className="cite-panel">
          <div className="cite-head">
            <h2 id="cite-title">Cite this paper</h2>
            <button type="button" className="round" onClick={close} aria-label="Close citation window"><FiX aria-hidden /></button>
          </div>
          <div className="switch" role="group" aria-label="Citation style">
            {formats.map((f) => <button key={f.id} type="button" aria-pressed={id === f.id} onClick={() => setId(f.id)}>{f.label}</button>)}
          </div>
          <pre className={id === "bibtex" ? "cite-code" : "cite-text"} tabIndex={0}>{text}</pre>
          <div className="cite-actions">
            <CopyButton key={id} text={text} label={`Copy ${format.label} citation`} />
            {downloads.map((d) => (
              <a key={d.file} className="round tip" href={dataUrl(d.type, d.make())} download={d.file} aria-label={d.label} data-tip={d.label}>
                <FiDownload aria-hidden /><small aria-hidden>{d.short}</small>
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}
