"use client";
// The „Frag Flo“ panel: a modal dialog docked bottom right (a bottom sheet
// on phones) with the conversation, the question box and the privacy note.
//
// Asking (lib/flo.ts has the contract's details):
//   1. POST {ASK_URL}/api/session → { challenge, difficulty }; the Web
//      Worker public/flo-pow.js finds the nonce (about a second, "Flo wird
//      vorbereitet …"); POST /api/session { challenge, nonce } →
//      { sessionToken }, kept in sessionStorage for this tab only.
//   2. POST /api/ask with X-Ask-Session: { question, history, locale,
//      source: "docs", page } → { answer, sources, answerId }.
//   3. Under each answer with an answerId: „Hilfreich?“ 👍 👎 (flowplan#1166).
//      POST /api/feedback without a session (the answerId is the proof):
//      { answerId, rating, reason?, comment? }. 👎 sends at once and
//      opens reasons and a comment to send along; failures are a quiet note.
// No cookies (credentials: "omit"), no referrer, nothing counted. The
// conversation stays in sessionStorage – gone when the tab closes, or with
// „Neu anfangen“ – and only its latest turns go along with a follow-up.
// Answers render as React elements (lib/flo-markdown.tsx), never as HTML.
import { useCallback, useEffect, useId, useRef, useState, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { Icon, X } from "../icons";
import {
  allowedLink,
  canRate,
  DEFAULT_MAX_QUESTION,
  describeProblem,
  docsPath,
  feedbackBody,
  feedbackProblem,
  FLO_REASONS,
  historyFor,
  MAX_FEEDBACK_COMMENT,
  MAX_KEPT,
  parseAnswer,
  parseTurns,
  REASON_LABELS,
  retryText,
  SESSION_MS,
  type FloFeedback,
  type FloProblem,
  type FloRating,
  type FloReason,
  type FloSource,
  type FloTurn,
} from "@/lib/flo";
import { renderFloMarkdown } from "@/lib/flo-markdown";
import { useLocale, usePrefix, useT } from "../i18n";
import { FloOtter } from "./flo-otter";
import { FLO_KEYS, readSession, writeSession } from "./flo-store";
import s from "./flo.module.css";

// Phosphor "ArrowClockwise" (regular) and "ArrowUp" (bold), see ../icons.tsx.
const ARROW_CLOCKWISE = "M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z";
// Phosphor "ThumbsUp" and "ThumbsDown" (regular).
const THUMBS_UP = "M234,80.12A24,24,0,0,0,216,72H160V56a40,40,0,0,0-40-40,8,8,0,0,0-7.16,4.42L75.06,96H32a16,16,0,0,0-16,16v88a16,16,0,0,0,16,16H204a24,24,0,0,0,23.82-21l12-96A24,24,0,0,0,234,80.12ZM32,112H72v88H32ZM223.94,97l-12,96a8,8,0,0,1-7.94,7H88V105.89l36.71-73.43A24,24,0,0,1,144,56V80a8,8,0,0,0,8,8h64a8,8,0,0,1,7.94,9Z";
const THUMBS_DOWN = "M239.82,157l-12-96A24,24,0,0,0,204,40H32A16,16,0,0,0,16,56v88a16,16,0,0,0,16,16H75.06l37.78,75.58A8,8,0,0,0,120,240a40,40,0,0,0,40-40V184h56a24,24,0,0,0,23.82-27ZM72,144H32V56H72Zm150,21.29a7.88,7.88,0,0,1-6,2.71H152a8,8,0,0,0-8,8v24a24,24,0,0,1-19.29,23.54L88,150.11V56H204a8,8,0,0,1,7.94,7l12,96A7.87,7.87,0,0,1,222,165.29Z";
const ARROW_UP_BOLD = "M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z";

type Phase = "idle" | "preparing" | "asking";
// Why Flo stopped answering on the docs (off, budget, global limit).
type FloStop = { kind: "off" | "budget" | "global"; question: string; retryAt?: Date | null };
class Problem extends Error {
  constructor(readonly problem: FloProblem) {
    super(problem.kind);
  }
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
    });
  } catch {
    throw new Problem({ kind: "error", status: 0 });
  }
  const data: unknown = await response.json().catch(() => null);
  if (!response.ok) throw new Problem(describeProblem(response.status, data));
  return data;
}

// The nonce for a challenge, from the worker (at most a minute).
function solve(challenge: string, difficulty: number): Promise<number> {
  return new Promise((resolve, reject) => {
    let worker: Worker;
    try {
      worker = new Worker("/flo-pow.js");
    } catch {
      reject(new Problem({ kind: "error", status: -1 }));
      return;
    }
    const timer = setTimeout(() => done(() => reject(new Problem({ kind: "error", status: -1 }))), 60000);
    const done = (then: () => void) => {
      clearTimeout(timer);
      worker.terminate();
      then();
    };
    worker.onmessage = (event: MessageEvent<{ nonce?: number; error?: string }>) =>
      done(() => (typeof event.data?.nonce === "number" ? resolve(event.data.nonce) : reject(new Problem({ kind: "error", status: -1 }))));
    worker.onerror = () => done(() => reject(new Problem({ kind: "error", status: -1 })));
    worker.postMessage({ challenge, difficulty });
  });
}

// A rating: "ok", or why not – never more than a quiet note.
type FeedbackResult = "ok" | "gone" | "limit" | "error";
async function sendFeedback(askUrl: string, body: FloFeedback): Promise<FeedbackResult> {
  try {
    const response = await fetch(`${askUrl}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
    });
    if (response.ok) return "ok";
    return feedbackProblem(response.status, await response.json().catch(() => null));
  } catch {
    return "error";
  }
}

function storedToken(): string | null {
  try {
    const { token, at } = JSON.parse(readSession(FLO_KEYS.session) || "null") as { token: string; at: number };
    return typeof token === "string" && Date.now() - at < SESSION_MS && Date.now() >= at ? token : null;
  } catch {
    return null;
  }
}

export default function FloPanel({
  askUrl,
  open,
  request,
  onClose,
  onStop,
}: {
  askUrl: string;
  open: boolean;
  request: { query: string; n: number };
  onClose: () => void;
  onStop: () => void;
}) {
  const t = useT();
  const locale = useLocale();
  const prefix = usePrefix();
  const path = usePathname();
  const titleId = useId();
  const counterId = useId();
  const noteId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  // The conversation of this tab (the panel renders only in the browser).
  const [turns, setTurns] = useState<FloTurn[]>(() => parseTurns(readSession(FLO_KEYS.turns)));
  const [question, setQuestion] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [problem, setProblem] = useState<{ problem: FloProblem; question: string } | null>(null);
  const [max, setMax] = useState(() => {
    const stored = Number(readSession(FLO_KEYS.max));
    return Number.isInteger(stored) && stored >= 20 && stored <= 10000 ? stored : DEFAULT_MAX_QUESTION;
  });
  const [announce, setAnnounce] = useState("");
  const [stop, setStop] = useState<FloStop | null>(null);
  const stopClose = useRef<HTMLButtonElement>(null);
  const focusStop = useRef(false);
  const stopWith = useCallback(
    (reason: FloStop) => {
      focusStop.current = !!dialog.current?.open;
      setStop(reason);
      onStop();
    },
    [onStop],
  );

  const save = (next: FloTurn[]) => {
    const kept = next.slice(-MAX_KEPT);
    setTurns(kept);
    writeSession(FLO_KEYS.turns, kept.length ? JSON.stringify(kept) : null);
  };
  // The reader's rating of one answer, kept with the conversation.
  const rated = useCallback((answerId: string, rating: FloRating) => {
    setTurns((current) => {
      const next = current.map((turn) => (turn.answerId === answerId ? { ...turn, rating } : turn));
      writeSession(FLO_KEYS.turns, next.length ? JSON.stringify(next) : null);
      return next;
    });
  }, []);

  // Opened and closed by the button; Escape and the backdrop close it.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      field.current?.focus();
    } else if (!open && d.open) d.close();
  }, [open]);
  // Flo stopped and took the panel and the button along: the focus goes to
  // the note, unless the reader had already closed the panel.
  useEffect(() => {
    if (stop && focusStop.current) stopClose.current?.focus();
  }, [stop]);

  // What came last – question, answer or problem – in view from its start.
  // Not after a rating, which changes an earlier turn.
  useEffect(() => {
    const box = log.current;
    const last = box?.lastElementChild as HTMLElement | null | undefined;
    if (box && last) box.scrollTop = last.offsetTop - box.offsetTop - 16;
  }, [turns.length, pending, problem]);

  const token = useCallback(async (): Promise<string> => {
    const kept = storedToken();
    if (kept) return kept;
    setPhase("preparing");
    const challenge = (await post(`${askUrl}/api/session`, {})) as { challenge?: unknown; difficulty?: unknown } | null;
    if (!challenge || typeof challenge.challenge !== "string" || !Number.isInteger(challenge.difficulty)) throw new Problem({ kind: "error", status: -2 });
    const nonce = await solve(challenge.challenge, challenge.difficulty as number);
    const session = (await post(`${askUrl}/api/session`, { challenge: challenge.challenge, nonce })) as { sessionToken?: unknown } | null;
    if (!session || typeof session.sessionToken !== "string") throw new Problem({ kind: "error", status: -2 });
    writeSession(FLO_KEYS.session, JSON.stringify({ token: session.sessionToken, at: Date.now() }));
    return session.sessionToken;
  }, [askUrl]);

  const busy = phase !== "idle";
  const send = useCallback(
    async (text: string) => {
      const q = text.trim();
      if (!q || busy) return;
      if (q.length > max) {
        setProblem({ problem: { kind: "too-long", max }, question: q });
        return;
      }
      // The example, "Try again" or send button pressed goes away or is
      // disabled now: the focus stays in the panel. With touch not in the
      // field, whose keyboard would cover the answer.
      if (document.activeElement instanceof HTMLButtonElement) (matchMedia("(pointer: fine)").matches ? field : log).current?.focus();
      setProblem(null);
      setPending(q);
      // What is being typed next stays (Try again sends the earlier question).
      setQuestion((typed) => (typed.trim() === q ? "" : typed));
      setAnnounce("");
      const slug = path.replace(/^\/(de|en|fr|zh)(?=\/|$)/, "").match(/^\/([a-z0-9-]+)$/)?.[1];
      const body = { question: q, history: historyFor(turns), locale, source: "docs", ...(slug ? { page: slug } : {}) };
      try {
        let data: unknown;
        for (let attempt = 0; ; attempt++) {
          const session = await token();
          setPhase("asking");
          try {
            data = await post(`${askUrl}/api/ask`, body, { "X-Ask-Session": session });
            break;
          } catch (error) {
            // An expired or unknown session: a new challenge, once.
            if (error instanceof Problem && error.problem.kind === "session" && attempt === 0) {
              writeSession(FLO_KEYS.session, null);
              continue;
            }
            throw error;
          }
        }
        const answer = parseAnswer(data);
        if (!answer) throw new Problem({ kind: "error", status: -2 });
        save([...turns, { question: q, ...answer, ...(answer.answerId ? { at: Date.now() } : {}) }]);
        setAnnounce(t("Flo hat geantwortet.", "Flo has answered."));
      } catch (error) {
        const p: FloProblem = error instanceof Problem ? error.problem : { kind: "error", status: -1 };
        if (p.kind === "off" || p.kind === "budget") stopWith({ kind: p.kind, question: q });
        else if (p.kind === "limit" && p.scope === "global") stopWith({ kind: "global", question: q, retryAt: p.retryAt });
        else {
          if (p.kind === "too-long" && p.max) {
            setMax(p.max);
            writeSession(FLO_KEYS.max, String(p.max));
          }
          setProblem({ problem: p, question: q });
          setQuestion((typed) => typed || q);
        }
      } finally {
        setPending(null);
        setPhase("idle");
      }
    },
    [askUrl, busy, locale, max, stopWith, path, t, token, turns],
  );

  // A request from the button or the search ("Flo fragen: …").
  const handled = useRef(0);
  useEffect(() => {
    if (request.n === handled.current) return;
    handled.current = request.n;
    // From the search: the query waits in the box, under the privacy note,
    // until the reader sends it.
    if (request.query) {
      setQuestion(request.query.slice(0, max));
      setProblem(null);
      requestAnimationFrame(() => field.current?.focus());
    }
  }, [request.n]);

  const restart = () => {
    save([]);
    setProblem(null);
    setQuestion("");
    setAnnounce(t("Neues Gespräch.", "New conversation."));
    field.current?.focus();
  };

  // Tab stays inside the panel.
  const trap = (event: React.KeyboardEvent) => {
    if (event.key !== "Tab" || !dialog.current) return;
    const items = [...dialog.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea:not([disabled]), [tabindex="0"]')].filter(
      (el) => el.offsetParent !== null,
    );
    if (!items.length) return;
    const first = items[0],
      last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const newTab = t("öffnet in neuem Tab", "opens in a new tab");
  const md = { prefix, newTab };
  const left = max - question.length;
  const status =
    phase === "preparing"
      ? t("Flo wird vorbereitet …", "Getting Flo ready …")
      : phase === "asking"
        ? t("Flo schaut in der Doku nach …", "Flo is looking it up in the docs …")
        : "";

  return (
    <>
      <dialog
        ref={dialog}
        className={s.panel}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          onClose();
        }}
        onClick={(e) => {
          if (e.target === dialog.current) onClose();
        }}
        onKeyDown={trap}
      >
        <div className={s.sheet}>
          <header className={s.head}>
            <FloOtter size={36} className={s.otter} />
            <div className={s.headText}>
              <h2 id={titleId}>{t("Frag Flo", "Ask Flo")}</h2>
              <p>{t("Antwortet aus dieser Dokumentation", "Answers from these docs")}</p>
            </div>
            {turns.length > 0 && (
              <button
                type="button"
                className={s.restart}
                onClick={restart}
                disabled={busy}
                aria-label={t("Neu anfangen", "Start over")}
                title={t("Neu anfangen", "Start over")}
              >
                <Icon path={ARROW_CLOCKWISE} size={17} aria-hidden="true" />
              </button>
            )}
            <button type="button" className={s.close} onClick={onClose} aria-label={t("Flo schließen", "Close Flo")}>
              <Icon path={X} size={18} aria-hidden="true" />
            </button>
          </header>

          <div className={s.log} ref={log} tabIndex={0} role="region" aria-label={t("Gespräch mit Flo", "Conversation with Flo")}>
            {turns.length === 0 && !pending && (
              <div className={s.hello}>
                <p>
                  <strong>{t("Hallo, ich bin Flo!", "Hi, I'm Flo!")}</strong>{" "}
                  {t(
                    "Frag mich etwas zu Flowplan – ich antworte aus dieser Dokumentation und sage dir, auf welchen Seiten es steht.",
                    "Ask me something about Flowplan – I answer from these docs and tell you which pages it comes from.",
                  )}
                </p>
                <ul className={s.examples}>
                  {[
                    t("Wie sichere ich meine Instanz?", "How do I back up my instance?"),
                    t("Wie lege ich ein Kanban-Board an?", "How do I create a kanban board?"),
                    t("Wie melde ich mich mit SSO an?", "How do I set up single sign-on?"),
                  ].map((example) => (
                    <li key={example}>
                      <button type="button" onClick={() => void send(example)} disabled={busy}>
                        {example}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {turns.map((turn, i) => (
              <Exchange key={i} turn={turn} md={md} prefix={prefix} newTab={newTab} t={t} askUrl={askUrl} onRated={rated} />
            ))}
            {pending && (
              <div className={s.exchange}>
                <p className={s.question}>{pending}</p>
                <p className={s.thinking}>
                  <span className={s.dots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  {status}
                </p>
              </div>
            )}
            {problem && (
              <ProblemNote
                problem={problem.problem}
                locale={locale}
                t={t}
                onRetry={problem.problem.kind === "error" ? () => void send(problem.question) : undefined}
              />
            )}
          </div>

          <form
            className={s.ask}
            onSubmit={(e) => {
              e.preventDefault();
              void send(question);
            }}
          >
            <label className="sr-only" htmlFor={`${titleId}-q`}>
              {t("Deine Frage an Flo", "Your question for Flo")}
            </label>
            <div className={s.field}>
              <textarea
                ref={field}
                id={`${titleId}-q`}
                rows={2}
                value={question}
                maxLength={max}
                placeholder={turns.length ? t("Noch eine Frage?", "Another question?") : t("Was möchtest du wissen?", "What would you like to know?")}
                aria-describedby={`${counterId} ${noteId}`}
                onChange={(e) => setQuestion(e.target.value.slice(0, max))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void send(question);
                  }
                }}
              />
              <button type="submit" className={s.send} disabled={busy || !question.trim()} aria-label={t("Frage senden", "Send question")}>
                <Icon path={ARROW_UP_BOLD} size={18} aria-hidden="true" />
              </button>
            </div>
            <div className={s.meta}>
              <p id={noteId} className={s.privacy}>
                {t(
                  "Deine Frage geht an Anthropic (Claude) und wird nur aus den öffentlichen Docs beantwortet.",
                  "Your question goes to Anthropic (Claude) and is answered only from the public docs.",
                )}{" "}
                <a href={`${prefix}/flo`}>{t("Mehr über Flo", "More about Flo")}</a>
              </p>
              <span id={counterId} className={s.counter} data-low={left < 50 ? "true" : undefined}>
                <span className="sr-only">{t("Zeichen:", "Characters:")} </span>
                {question.length} / {max}
              </span>
            </div>
          </form>
          <span className="sr-only" role="status" aria-live="polite">
            {status || announce}
          </span>
        </div>
      </dialog>
      <StopNote ref={stopClose} stop={stop} locale={locale} t={t} onDismiss={() => setStop(null)} />
    </>
  );
}

// Shown bottom right once the panel has closed because Flo stopped, with the
// question that got no answer, until the reader closes it.
function StopNote({ ref, stop, locale, t, onDismiss }: { ref: RefObject<HTMLButtonElement | null>; stop: FloStop | null; locale: "de" | "en"; t: T; onDismiss: () => void }) {
  const text = !stop
    ? ""
    : stop.kind === "budget"
      ? t(
          "Flo hat für diesen Monat alle Fragen beantwortet, die er darf, und macht bis zum nächsten Monat Pause. Die Suche hilft dir weiter.",
          "Flo has answered all the questions he may this month and is taking a break until next month. The search is still here for you.",
        )
      : stop.kind === "global" && stop.retryAt
        ? t(
            `Flo hat gerade sehr viele Fragen beantwortet und macht bis ${retryText(stop.retryAt, locale)} Pause. Die Suche hilft dir weiter.`,
            `Flo has answered a lot of questions just now and is taking a break until ${retryText(stop.retryAt, locale)}. The search is still here for you.`,
          )
        : t("Flo macht gerade eine Pause. Die Suche hilft dir weiter.", "Flo is taking a break right now. The search is still here for you.");
  return (
    <div className={s.stopNote} role="status" aria-live="polite" data-shown={stop ? "true" : undefined}>
      {stop && (
        <>
          <FloOtter size={28} small />
          <div>
            <p>{text}</p>
            <p className={s.stopQuestion}>
              {t("Deine Frage:", "Your question:")} {stop.question}
            </p>
          </div>
          <button ref={ref} type="button" onClick={onDismiss} aria-label={t("Hinweis schließen", "Close notice")}>
            <Icon path={X} size={16} aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

type T = (de: string, en: string) => string;

function Exchange({
  turn,
  md,
  prefix,
  newTab,
  t,
  askUrl,
  onRated,
}: {
  turn: FloTurn;
  md: { prefix: string; newTab: string };
  prefix: string;
  newTab: string;
  t: T;
  askUrl: string;
  onRated: (answerId: string, rating: FloRating) => void;
}) {
  return (
    <div className={s.exchange}>
      <p className={s.question}>{turn.question}</p>
      <div className={s.answer}>
        <FloOtter size={22} small className={s.otter} />
        <div className={s.answerText}>
          {renderFloMarkdown(turn.answer, md)}
          {turn.sources.length > 0 && <Sources sources={turn.sources} prefix={prefix} newTab={newTab} t={t} />}
          {turn.answerId && canRate(turn) && <Rating answerId={turn.answerId} rating={turn.rating} askUrl={askUrl} onRated={onRated} t={t} />}
        </div>
      </div>
    </div>
  );
}

// „Hilfreich? 👍 👎“ under an answer (flowplan#1166). 👍 sends at once; 👎
// sends at once too (so closing the panel still counts) and opens the
// reasons and an optional comment, sent along with „Senden“. The last rating
// wins, so the reader can change it. Errors stay a small note.
function Rating({
  answerId,
  rating,
  askUrl,
  onRated,
  t,
}: {
  answerId: string;
  rating?: FloRating;
  askUrl: string;
  onRated: (answerId: string, rating: FloRating) => void;
  t: T;
}) {
  const id = useId();
  const [details, setDetails] = useState(false);
  const [reason, setReason] = useState<FloReason | null>(null);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState<FeedbackResult | "thanks" | null>(null);
  const [gone, setGone] = useState(false);
  const downButton = useRef<HTMLButtonElement>(null);
  const firstChip = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (details) firstChip.current?.focus();
  }, [details]);

  const submit = async (body: FloFeedback, thanks: boolean) => {
    setSending(true);
    const result = await sendFeedback(askUrl, body);
    setSending(false);
    if (result === "gone") setGone(true);
    setNote(result === "ok" ? (thanks ? "thanks" : null) : result);
    return result;
  };

  const rate = (value: FloRating) => {
    if (sending) return;
    if (value === "down" && rating === "down") {
      setDetails(true);
      return;
    }
    if (value === rating) return;
    onRated(answerId, value);
    setNote(null);
    setDetails(value === "down");
    void submit(feedbackBody(answerId, value), value === "up");
  };

  const finish = async (withDetails: boolean) => {
    if (withDetails && (reason || comment.trim())) {
      const result = await submit(feedbackBody(answerId, "down", reason, comment), true);
      if (result !== "ok") return downButton.current?.focus();
    } else setNote((n) => (n === null ? "thanks" : n));
    setDetails(false);
    setReason(null);
    setComment("");
    downButton.current?.focus();
  };

  const message =
    note === "thanks"
      ? t("Danke für dein Feedback!", "Thanks for your feedback!")
      : note === "gone"
        ? t("Diese Antwort lässt sich nicht mehr bewerten.", "This answer can no longer be rated.")
        : note === "limit"
          ? t("Gerade ist zu viel los – versuch es später noch einmal.", "Too much at once – please try again later.")
          : note === "error"
            ? t("Dein Feedback kam nicht an. Versuch es gleich noch einmal.", "Your feedback didn't get through. Please try again in a moment.")
            : "";

  return (
    <div className={s.rating}>
      {!gone && (
        <div className={s.rateRow} role="group" aria-labelledby={`${id}-q`}>
          <span id={`${id}-q`}>{t("Hilfreich?", "Helpful?")}</span>
          <RateButton
            path={THUMBS_UP}
            label={t("Ja, hilfreich", "Yes, helpful")}
            pressed={rating === "up"}
            onClick={() => rate("up")}
          />
          <RateButton
            ref={downButton}
            path={THUMBS_DOWN}
            label={t("Nein, nicht hilfreich", "No, not helpful")}
            pressed={rating === "down"}
            expanded={rating === "down" ? details : undefined}
            controls={details ? `${id}-details` : undefined}
            onClick={() => rate("down")}
          />
        </div>
      )}
      {details && !gone && (
        <form
          id={`${id}-details`}
          className={s.rateDetails}
          aria-labelledby={`${id}-why`}
          onSubmit={(e) => {
            e.preventDefault();
            void finish(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              void finish(false);
            }
          }}
        >
          <p id={`${id}-why`}>{t("Was hat nicht gepasst?", "What was wrong?")}</p>
          <div className={s.chips} role="group" aria-labelledby={`${id}-why`}>
            {FLO_REASONS.map((value, i) => (
              <button
                key={value}
                ref={i === 0 ? firstChip : undefined}
                type="button"
                aria-pressed={reason === value}
                onClick={() => setReason((r) => (r === value ? null : value))}
              >
                {t(REASON_LABELS[value].de, REASON_LABELS[value].en)}
              </button>
            ))}
          </div>
          <label htmlFor={`${id}-comment`}>{t("Möchtest du etwas ergänzen? (optional)", "Anything to add? (optional)")}</label>
          <textarea
            id={`${id}-comment`}
            rows={2}
            value={comment}
            maxLength={MAX_FEEDBACK_COMMENT}
            aria-describedby={`${id}-count`}
            onChange={(e) => setComment(e.target.value.slice(0, MAX_FEEDBACK_COMMENT))}
          />
          <div className={s.rateActions}>
            <span id={`${id}-count`} className={s.counter} data-low={MAX_FEEDBACK_COMMENT - comment.length < 50 ? "true" : undefined}>
              <span className="sr-only">{t("Zeichen:", "Characters:")} </span>
              {comment.length} / {MAX_FEEDBACK_COMMENT}
            </span>
            <button type="button" className={s.skip} onClick={() => void finish(false)} disabled={sending}>
              {t("Überspringen", "Skip")}
            </button>
            <button type="submit" className={s.rateSend} disabled={sending || (!reason && !comment.trim())}>
              {t("Senden", "Send")}
            </button>
          </div>
        </form>
      )}
      <p className={s.rateNote} role="status" aria-live="polite" data-kind={note ?? undefined}>
        {message}
      </p>
    </div>
  );
}

function RateButton({
  ref,
  path,
  label,
  pressed,
  expanded,
  controls,
  onClick,
}: {
  ref?: RefObject<HTMLButtonElement | null>;
  path: string;
  label: string;
  pressed: boolean;
  expanded?: boolean;
  controls?: string;
  onClick: () => void;
}) {
  return (
    <button
      ref={ref}
      type="button"
      className={s.rate}
      aria-pressed={pressed}
      aria-expanded={expanded}
      aria-controls={controls}
      title={label}
      onClick={onClick}
    >
      <Icon path={path} size={16} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </button>
  );
}

function Sources({ sources, prefix, newTab, t }: { sources: FloSource[]; prefix: string; newTab: string; t: T }) {
  return (
    <div className={s.sources}>
      <p>{t("Quellen", "Sources")}</p>
      <ul>
        {sources.map((source) => {
          const href = allowedLink(source.url);
          if (!href) return null;
          const local = docsPath(href, prefix);
          return (
            <li key={href}>
              {local ? (
                <a href={local}>{source.title}</a>
              ) : (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {source.title}
                  <span className="sr-only"> ({newTab})</span>
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ProblemNote({ problem, locale, t, onRetry }: { problem: FloProblem; locale: "de" | "en"; t: T; onRetry?: () => void }) {
  let text: string;
  if (problem.kind === "limit")
    text = problem.retryAt
      ? t(
          `Du hast gerade sehr viele Fragen gestellt. Ab ${retryText(problem.retryAt, locale)} kannst du Flo wieder fragen – bis dahin hilft dir die Suche.`,
          `You've asked a lot of questions just now. You can ask Flo again from ${retryText(problem.retryAt, locale)} – until then, the search is here for you.`,
        )
      : t(
          "Du hast gerade sehr viele Fragen gestellt. Versuch es etwas später noch einmal.",
          "You've asked a lot of questions just now. Please try again a little later.",
        );
  else if (problem.kind === "too-long")
    text = t(
      `Deine Frage ist zu lang – höchstens ${problem.max ?? DEFAULT_MAX_QUESTION} Zeichen.`,
      `Your question is too long – ${problem.max ?? DEFAULT_MAX_QUESTION} characters at most.`,
    );
  else text = t("Flo konnte gerade nicht antworten. Versuch es gleich noch einmal.", "Flo couldn't answer just now. Please try again in a moment.");
  return (
    <div className={s.problem} role="alert" data-kind={problem.kind}>
      <p>{text}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          <Icon path={ARROW_CLOCKWISE} size={14} aria-hidden="true" />
          {t("Nochmal versuchen", "Try again")}
        </button>
      )}
    </div>
  );
}
