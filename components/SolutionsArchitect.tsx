"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
  ARCHITECT_SYSTEM_PROMPT,
  greeting,
  initialState,
  respond,
  userMsg,
  type AgentMsg,
  type ArchitectState,
} from "../lib/architect";

/* Optional LLM proxy (see serverless/architect-proxy). Empty = in-browser engine only. */
const API = process.env.NEXT_PUBLIC_ARCHITECT_API || "";
const STORE_KEY = "trigital-architect-v1";
export const OPEN_EVENT = "trigital:open-architect";

type Saved = { state: ArchitectState; msgs: AgentMsg[] };

function load(): Saved | null {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}
function save(v: Saved) {
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(v));
  } catch {
    /* storage unavailable — conversation simply isn't persisted */
  }
}

/* Tiny safe formatter: **bold**, *italic*, blank-line paragraphs. No HTML injection. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\n{2,}/).map((para, i) => (
        <p key={i}>
          {para.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((chunk, j) =>
            chunk.startsWith("**") ? (
              <strong key={j}>{chunk.slice(2, -2)}</strong>
            ) : chunk.startsWith("*") && chunk.endsWith("*") && chunk.length > 2 ? (
              <em key={j}>{chunk.slice(1, -1)}</em>
            ) : (
              <Fragment key={j}>{chunk}</Fragment>
            )
          )}
        </p>
      ))}
    </>
  );
}

async function askLlm(history: AgentMsg[]): Promise<string> {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system: ARCHITECT_SYSTEM_PROMPT,
      messages: history.map((m) => ({ role: m.role === "agent" ? "assistant" : "user", content: m.text })),
    }),
  });
  if (!res.ok) throw new Error(`architect api ${res.status}`);
  const data = (await res.json()) as { reply?: string };
  if (!data.reply) throw new Error("empty reply");
  return data.reply;
}

export default function SolutionsArchitect() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ArchitectState>(initialState);
  const [msgs, setMsgs] = useState<AgentMsg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [nudge, setNudge] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const stateRef = useRef(state);
  const msgsRef = useRef(msgs);
  stateRef.current = state;
  msgsRef.current = msgs;

  // restore or greet
  useEffect(() => {
    const saved = load();
    if (saved?.msgs?.length) {
      setState(saved.state);
      setMsgs(saved.msgs);
    } else {
      setMsgs(greeting());
    }
    let seen = false;
    try { seen = sessionStorage.getItem(`${STORE_KEY}-nudged`) === "1"; } catch { /* ignore */ }
    if (seen || (saved?.msgs?.length ?? 0) > 1) return;
    const t = window.setTimeout(() => {
      setNudge(true);
      try { sessionStorage.setItem(`${STORE_KEY}-nudged`, "1"); } catch { /* ignore */ }
    }, 8000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (msgs.length) save({ state, msgs });
  }, [state, msgs]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = useCallback(async (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const u = userMsg(text);
    const history = [...msgsRef.current, u];
    setMsgs(history);
    setInput("");
    setTyping(true);

    let replies: AgentMsg[] | null = null;
    let next = stateRef.current;
    if (API) {
      try {
        const reply = await askLlm(history);
        replies = [{ id: `${u.id}r`, role: "agent", text: reply }];
      } catch {
        replies = null; // fall back to the in-browser engine
      }
    }
    if (!replies) {
      const out = respond(stateRef.current, text);
      next = out.state;
      replies = out.replies;
      await new Promise((r) => setTimeout(r, 450 + Math.min(text.length * 6, 500)));
    }
    setState(next);
    setTyping(false);
    setMsgs((m) => [...m, ...replies!]);
  }, []);

  // open from anywhere on the site: window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { message } }))
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      setNudge(false);
      const message = (e as CustomEvent<{ message?: string }>).detail?.message;
      if (message) window.setTimeout(() => send(message), 250);
      else window.setTimeout(() => inputRef.current?.focus(), 250);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [send]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const reset = () => {
    const fresh = initialState();
    setState(fresh);
    setMsgs(greeting());
    try { sessionStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
  };

  const last = msgs[msgs.length - 1];
  const chips = !typing && last?.role === "agent" ? last.chips : undefined;

  return (
    <>
      {!open && (
        <div className="arch-launch-wrap">
          {nudge && (
            <button className="arch-nudge" onClick={() => { setOpen(true); setNudge(false); }}>
              Which of your workflows could an AI agent run? <strong>Find out in 2 min →</strong>
            </button>
          )}
          <button
            className="arch-launch"
            onClick={() => { setOpen(true); setNudge(false); }}
            aria-label="Open the Trigital Solutions Architect chat"
            aria-haspopup="dialog"
          >
            <span className="arch-launch-icon" aria-hidden="true">
              <img src="/assets/logo-symbol.svg" alt="" width={26} height={26} />
              <i className="arch-live" />
            </span>
            <span className="arch-launch-text">Map my automation</span>
          </button>
        </div>
      )}

      {open && (
        <section className="arch-panel" role="dialog" aria-modal="false" aria-labelledby="arch-title">
          <header className="arch-head">
            <span className="arch-avatar" aria-hidden="true">
              <img src="/assets/logo-symbol.svg" alt="" width={24} height={24} />
            </span>
            <div className="arch-id">
              <strong id="arch-title">Trigital Solutions Architect</strong>
              <span><i className="arch-live" /> Autonomous AI agent · online</span>
            </div>
            <button className="arch-icon-btn" onClick={reset} aria-label="Start a new conversation" title="Start over">↺</button>
            <button className="arch-icon-btn" onClick={() => setOpen(false)} aria-label="Close chat" title="Close">✕</button>
          </header>

          <div className="arch-log" ref={logRef} aria-live="polite" aria-relevant="additions">
            {msgs.map((m) => (
              <div key={m.id} className={`arch-msg ${m.role}`}>
                <div className={`arch-bubble${m.compare ? " compare" : ""}`}>
                  <Rich text={m.text} />
                  {m.workflow && (
                    <div className="arch-wf">
                      <p className="arch-wf-name">{m.workflow.name}</p>
                      <ol>
                        {m.workflow.steps.map((st, i) => (
                          <li key={i}>
                            <span className="arch-wf-num">{i + 1}</span>
                            <div><strong>{st.title}</strong><span>{st.detail}</span></div>
                          </li>
                        ))}
                      </ol>
                      {m.workflow.roi && (
                        <div className="arch-roi">
                          <div><b>{m.workflow.roi.hoursSaved}h</b><span>freed / week</span></div>
                          <div><b>{m.workflow.roi.fte}</b><span>FTE capacity</span></div>
                          <div><b>{m.workflow.roi.payback.replace("~", "")}</b><span>est. payback</span></div>
                        </div>
                      )}
                    </div>
                  )}
                  {m.booking && (
                    <div className="arch-book">
                      <a className="btn btn-primary" href={m.booking.mailto}>Send request</a>
                      <a className="btn btn-outline" href="/contact">Use contact form</a>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="arch-msg agent">
                <div className="arch-bubble arch-typing" aria-label="Architect is typing"><i /><i /><i /></div>
              </div>
            )}
          </div>

          {chips && chips.length > 0 && (
            <div className="arch-chips" role="group" aria-label="Suggested replies">
              {chips.map((c) => (
                <button key={c} onClick={() => send(c)}>{c}</button>
              ))}
            </div>
          )}

          <form
            className="arch-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe a task your team repeats…"
              aria-label="Message the Solutions Architect"
              maxLength={600}
            />
            <button type="submit" className="arch-send" disabled={!input.trim() || typing} aria-label="Send">➤</button>
          </form>
          <p className="arch-foot">AI agent · conversations stay in your browser until you send a request.</p>
        </section>
      )}
    </>
  );
}
