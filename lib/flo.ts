// „Frag Flo“ / "Ask Flo": the docs assistant. The answers come from the
// separate service flowplan-ask (ASK_URL, default https://ask.flowplan.org),
// which retrieves these docs itself and asks Claude; this site only shows
// the button, the panel and the answers. What is shared with the service's
// contract lives here, free of React and the DOM, so tests/flo.test.ts can
// check it: the address, the status, the answers and errors, the bounded
// conversation and which links an answer may contain.
import { DISCORD_URL } from "./links";
import type { Locale } from "./i18n";

// ------------------------------------------------------------ address
export const ASK_DEFAULT = "https://ask.flowplan.org";
// ASK_URL changes the service's address (https, or http on localhost for
// tests); empty, "off" or "false" turns Flo off – no button, no request.
// Read by the server when it renders a page, so it also works on a running
// container (a NEXT_PUBLIC_ variable would be frozen into the image).
export function askUrl(env: Record<string, string | undefined> = process.env): string | null {
  const value = env.ASK_URL;
  if (value === undefined) return ASK_DEFAULT;
  const trimmed = value.trim();
  if (!trimmed || /^(off|false|0|no)$/i.test(trimmed)) return null;
  try {
    const url = new URL(trimmed);
    const local = url.hostname === "127.0.0.1" || url.hostname === "localhost";
    if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) return null;
    return url.origin + url.pathname.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

// ------------------------------------------------------------ limits
// The service's defaults (admin can change them); a response that names
// another maximum replaces them for the tab.
export const DEFAULT_MAX_QUESTION = 500;
// History entries sent along (a question or an answer each).
export const MAX_TURNS = 6;
export const MAX_CONVERSATION_CHARS = 4000;
// Exchanges kept in the tab for showing (the request sends fewer, above).
export const MAX_KEPT = 12;
// The service's session token lives 2 hours; renew a little earlier.
export const SESSION_MS = 110 * 60 * 1000;
// The status check is in its own small module: the button loads with every
// page, the rest of this file only with the panel.
export { STATUS_MS, statusAllowsDocs } from "./flo-status";

// ------------------------------------------------------------ answers
export type FloSource = { title: string; url: string };
export type FloAnswer = { answer: string; sources: FloSource[]; answerId?: string };

// POST /api/ask → { answer, sources, answerId, usage }. Sources keep only
// allowed links (below) with a title; at most 8, no duplicates. answerId
// (flowplan#1166) is what a rating names; without one (an older service)
// the answer shows no rating.
export function parseAnswer(data: unknown): FloAnswer | null {
  if (!data || typeof data !== "object") return null;
  const { answer, sources, answerId } = data as { answer?: unknown; sources?: unknown; answerId?: unknown };
  if (typeof answer !== "string" || !answer.trim()) return null;
  const seen = new Set<string>();
  const list: FloSource[] = [];
  for (const item of Array.isArray(sources) ? sources : []) {
    if (!item || typeof item !== "object") continue;
    const { title, url } = item as { title?: unknown; url?: unknown };
    const href = typeof url === "string" ? allowedLink(url) : null;
    if (!href || seen.has(href)) continue;
    seen.add(href);
    list.push({ title: typeof title === "string" && title.trim() ? title.trim().slice(0, 140) : href, url: href });
    if (list.length >= 8) break;
  }
  const text = answer.slice(0, 20000);
  // flowplan-ask sends answers without a sources heading (`sources` carries
  // them); an older service ended them with its own "Sources:"/"Quellen:"
  // list. The panel shows the sources as a box of its own, so such a list
  // in the text goes (#432).
  const id = validAnswerId(answerId);
  return { answer: list.length ? withoutSourcesTail(text) : text, sources: list, ...(id ? { answerId: id } : {}) };
}

// The service's answer ids: 22 URL-safe characters (128 random bits).
export const validAnswerId = (value: unknown): string | null =>
  typeof value === "string" && /^[A-Za-z0-9_-]{22}$/.test(value) ? value : null;

// The trailing "Sources:" / "Quellen:" line and the "-" list right after it.
export function withoutSourcesTail(answer: string) {
  const match = answer.match(/\n[ \t]*(?:\*\*)?(?:Sources|Quellen|Sources\s?:|来源|Источники)(?:\*\*)?[ \t]*[:：]?(?:\*\*)?[ \t]*\n(?:[ \t]*[-*][^\n]*(?:\n|$))+\s*$/);
  return match ? answer.slice(0, match.index).trimEnd() : answer;
}

// What a failed request means for the reader. 429 { error: "limit", scope,
// retryAt }, 503 { error: "off" }; 401 an expired or unknown session
// (invalid_session: solve a new challenge once); 400 too_long with the
// maximum (`max`); anything else (403 cross_origin, 502 upstream, …) is an
// error to try again later.
export type FloProblem =
  | { kind: "limit"; scope: "subject" | "global"; retryAt: Date | null }
  | { kind: "off" }
  | { kind: "budget" }
  | { kind: "session" }
  | { kind: "too-long"; max: number | null }
  | { kind: "error"; status: number };

export function describeProblem(status: number, data: unknown): FloProblem {
  const body = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  if (status === 429 || body.error === "limit") {
    if (body.scope === "budget") return { kind: "budget" };
    const at = typeof body.retryAt === "string" ? new Date(body.retryAt) : null;
    const retryAt = at && Number.isFinite(at.getTime()) ? at : null;
    return { kind: "limit", scope: body.scope === "global" ? "global" : "subject", retryAt };
  }
  if (status === 503 || body.error === "off") return { kind: "off" };
  if (status === 401 || body.error === "invalid_session") return { kind: "session" };
  if (body.error === "too_long") {
    return { kind: "too-long", max: maxQuestionFrom(body) };
  }
  if (status === 400) {
    const max = maxQuestionFrom(body);
    if (max) return { kind: "too-long", max };
  }
  return { kind: "error", status };
}

// The longest question the service takes, when a response names it.
export function maxQuestionFrom(body: Record<string, unknown>): number | null {
  for (const key of ["maxQuestionChars", "max", "limit"]) {
    const value = body[key];
    if (typeof value === "number" && Number.isInteger(value) && value >= 20 && value <= 10000) return value;
  }
  return null;
}

// "14:30" today, otherwise "Fr., 14:30" / "Fri 2:30 PM"; in the reader's
// time zone.
export function retryText(at: Date, locale: Locale, now = new Date(), timeZone?: string): string {
  const tag = locale === "de" ? "de-DE" : "en-GB";
  const time = new Intl.DateTimeFormat(tag, { hour: "2-digit", minute: "2-digit", timeZone }).format(at);
  const day = (d: Date) => new Intl.DateTimeFormat("en-CA", { dateStyle: "short", timeZone }).format(d);
  if (day(at) === day(now)) return time;
  const days = (at.getTime() - now.getTime()) / 86400000;
  const date = new Intl.DateTimeFormat(tag, days < 6 ? { weekday: "short", timeZone } : { day: "numeric", month: "short", timeZone }).format(at);
  return `${date}, ${time}`;
}

// ------------------------------------------------------------ conversation
export type FloTurn = {
  question: string;
  answer: string;
  sources: FloSource[];
  // Rating (flowplan#1166): the answer's id, when it was given (ms) and the
  // reader's rating so far.
  answerId?: string;
  at?: number;
  rating?: FloRating;
};
export type FloHistoryItem = { role: "user" | "assistant"; text: string };

// The history sent with a follow-up, bounded like the service bounds it
// (flowplan-ask: maxTurns, maxConversationChars): the newest MAX_TURNS
// entries – each question and each answer counts as one – then the oldest
// dropped until all fit into MAX_CONVERSATION_CHARS characters.
export function historyFor(turns: FloTurn[], maxEntries = MAX_TURNS, maxChars = MAX_CONVERSATION_CHARS): FloHistoryItem[] {
  const entries = turns
    .flatMap((turn): FloHistoryItem[] => [
      { role: "user", text: turn.question },
      { role: "assistant", text: turn.answer },
    ])
    .slice(-maxEntries);
  let used = entries.reduce((n, e) => n + e.text.length, 0);
  while (entries.length && used > maxChars) used -= entries.shift()!.text.length;
  return entries;
}

// The conversation as stored in sessionStorage – checked when read back,
// since anything can be in there.
export function parseTurns(raw: string | null): FloTurn[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data
      .filter((t): t is FloTurn => !!t && typeof t.question === "string" && typeof t.answer === "string")
      .map((t) => {
        const turn: FloTurn = { question: t.question, answer: t.answer, sources: parseAnswer({ answer: "x", sources: t.sources })?.sources ?? [] };
        const id = validAnswerId(t.answerId);
        if (id) {
          turn.answerId = id;
          if (typeof t.at === "number" && Number.isFinite(t.at)) turn.at = t.at;
          if (t.rating === "up" || t.rating === "down") turn.rating = t.rating;
        }
        return turn;
      })
      .slice(-MAX_KEPT);
  } catch {
    return [];
  }
}

// ------------------------------------------------------------ rating
// POST /api/feedback (flowplan#1166), no session and no proof of work (the
// answerId is the proof): { answerId, rating, reason?, comment? } → 200
// { ok: true }; 400 invalid, 404 unknown_answer, 429 limit. One
// rating per answer, the last one wins, changeable for 24 hours; reason and
// comment only with "down".
export type FloRating = "up" | "down";
export const FLO_REASONS = ["wrong", "incomplete", "outdated", "unclear", "off_topic"] as const;
export type FloReason = (typeof FLO_REASONS)[number];
export const REASON_LABELS: Record<FloReason, { de: string; en: string }> = {
  wrong: { de: "Falsch", en: "Wrong" },
  incomplete: { de: "Unvollständig", en: "Incomplete" },
  outdated: { de: "Veraltet", en: "Outdated" },
  unclear: { de: "Unverständlich", en: "Unclear" },
  off_topic: { de: "An der Frage vorbei", en: "Missed my question" },
};
export const MAX_FEEDBACK_COMMENT = 500;
// How long the service takes a rating; afterwards the row goes.
export const RATING_MS = 24 * 60 * 60 * 1000;

export type FloFeedback = { answerId: string; rating: FloRating; reason?: FloReason; comment?: string };

// The request body: reason and comment only with "down", the comment
// trimmed and at most 500 characters, empty parts left out.
export function feedbackBody(answerId: string, rating: FloRating, reason?: FloReason | null, comment?: string | null): FloFeedback {
  const body: FloFeedback = { answerId, rating };
  if (rating !== "down") return body;
  if (reason && (FLO_REASONS as readonly string[]).includes(reason)) body.reason = reason;
  const text = (comment ?? "").trim().slice(0, MAX_FEEDBACK_COMMENT).trim();
  if (text) body.comment = text;
  return body;
}

// Whether an answer can still be rated: it has an id and is younger than
// 24 hours (an answer without a time – stored before – counts as rateable).
export const canRate = (turn: FloTurn, now = Date.now()) => !!turn.answerId && (turn.at === undefined || now - turn.at < RATING_MS);

// A failed rating is only a quiet note: "gone" (404 unknown_answer: older
// than 24 hours), "limit" (429) or anything else.
export function feedbackProblem(status: number, data: unknown): "gone" | "limit" | "error" {
  const body = (data && typeof data === "object" ? data : {}) as Record<string, unknown>;
  if (status === 404 || body.error === "unknown_answer") return "gone";
  if (status === 429) return "limit";
  return "error";
}

// ------------------------------------------------------------ links
// An answer may link only to these docs, the website, the status page of
// the hosted services, entries of the marketplace, Flowplan's GitHub repositories and the Discord
// invite (flowplan-ask's allow-list); everything else stays plain text.
// Relative links (/installation) mean these docs.
const DOCS_HOST = "docs.flowplan.org";
export function allowedLink(href: string): string | null {
  const value = href.trim();
  // Backslashes and protocol-relative addresses (//host) could leave the
  // site once a docs link becomes a local path (docsPath).
  if (value.includes("\\") || value.startsWith("//")) return null;
  let url: URL;
  try {
    url = new URL(value.startsWith("/") ? `https://${DOCS_HOST}${value}` : value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
  if (url.pathname.includes("//") || /%2f|%5c/i.test(url.pathname)) return null;
  const host = url.hostname.toLowerCase();
  const ok =
    host === DOCS_HOST ||
    host === "flowplan.org" ||
    host === "www.flowplan.org" ||
    host === "status.flowplan.org" ||
    // The marketplace: its start page and an entry's page (flowplan#1549).
    (host === "marketplace.flowplan.org" && /^\/(t\/[a-z0-9-]{1,60})?$/.test(url.pathname) && !url.search && !url.hash) ||
    (host === "github.com" && /^\/yannicschuller\/flowplan[a-z0-9-]*(\/|$)/i.test(url.pathname)) ||
    url.href.replace(/\/$/, "") === DISCORD_URL;
  return ok ? url.href : null;
}

// A docs link opens on this site, in the same tab and the reader's language
// prefix: https://docs.flowplan.org/en/installation#x → /en/installation#x
// (or /installation#x under the adaptive addresses).
export function docsPath(href: string, prefix: string): string | null {
  const url = new URL(href);
  if (url.hostname !== DOCS_HOST || url.pathname.includes("//")) return null;
  const fixed = url.pathname.match(/^\/(de|en)(\/.*)?$/);
  const rest = fixed ? fixed[2] || "/" : url.pathname;
  const lang = fixed ? `/${fixed[1]}` : prefix;
  const path = `${lang}${rest === "/" && lang ? "" : rest}${url.search}${url.hash}` || "/";
  // Exactly one slash first – never a protocol-relative //host.
  return /^\/(?![/\\])/.test(path) ? path : null;
}
