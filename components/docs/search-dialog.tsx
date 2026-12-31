"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Icon, MAGNIFYING_GLASS } from "../icons";
import type { DocSearchEntry } from "@/lib/docs";
import { docsIssueUrl } from "@/lib/issue-url";
import { highlight, searchDocs, suggest, type SearchHit } from "@/lib/search";
import { looksSensitive, resultBucket, searchTerm, track } from "@/lib/track";
import { useLocale, usePrefix, useT } from "../i18n";
import { askFlo, useFlo } from "./flo-store";
import { FloOtter } from "./flo-otter";
import s from "./docs.module.css";

// Marks the matched terms of a title or snippet.
function Marked({ text, terms }: { text: string; terms: string[] }) {
  return <>{highlight(text, terms).map((piece, i) => (piece.hit ? <mark key={i}>{piece.text}</mark> : piece.text))}</>;
}

// Phosphor "ArrowRight" (regular), see ../icons.tsx.
const ARROW_RIGHT = "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z";

const LISTBOX_ID = "docs-search-results";
const optionId = (i: number) => `docs-search-option-${i}`;

// The search: the field in the header opens a dialog, so do ⌘K / Ctrl+K and
// "/". Results are pages and sections ("Page › Section") with the matching
// sentence; Enter or a click jumps to the heading, which lights up briefly
// (CSS :target). The index of all pages is fetched once, when the dialog
// first opens (version: a fingerprint of the content, so the response can
// be cached). Nothing leaves the browser except the anonymous counters of
// lib/track.ts and, when the site counts them (misses), the normalised term
// of a search without results (lib/search-misses.ts) – without cookies.
export default function SearchDialog({ version, popular, opens, early, misses = false }: { version: string; popular: { slug: string; title: string }[]; opens: number; early: RefObject<string | null | undefined>; misses?: boolean }) {
  const t = useT();
  const locale = useLocale();
  const prefix = usePrefix();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState<DocSearchEntry[] | null>(null);
  // Why the index could not be loaded (HTTP status or error), shown as the
  // message's tooltip and in the console for diagnosis.
  const [failed, setFailed] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const loading = useRef(false);
  // What is said instead of results.
  const notice = useRef<HTMLDivElement>(null);
  // Search terms already counted on this page view (lib/track.ts).
  const reported = useRef(new Set<string>());
  // „Flo fragen: …“ as the last option while Flo answers (flo.tsx).
  const { available: floOn } = useFlo();

  const load = useCallback(() => {
    if (loading.current) return;
    loading.current = true;
    setBusy(true);
    const url = `/api/search-index/${locale}?v=${encodeURIComponent(version)}`;
    const get = () =>
      fetch(url).then((r) =>
        r.ok
          ? (r.json() as Promise<DocSearchEntry[]>).catch((error: unknown) => Promise.reject(new Error(`HTTP ${r.status}, unreadable JSON: ${error}`)))
          : Promise.reject(new Error(`HTTP ${r.status}`)),
      );
    // One retry after a short pause covers a dropped connection or a
    // restarting server.
    get()
      .catch(() => new Promise((resolve) => setTimeout(resolve, 1000)).then(get))
      .then((data) => {
        // "Try again" and the link beside it go away: on in the field, where
        // the results show.
        if (notice.current?.contains(document.activeElement)) input.current?.focus();
        setIndex(data);
        setFailed(null);
      })
      .catch((error: unknown) => {
        // Loads again with "Try again" and with the next opening.
        loading.current = false;
        const reason = error instanceof Error ? error.message : String(error);
        console.warn(`Search index ${url}: ${reason}`);
        setFailed(reason);
      })
      .finally(() => setBusy(false));
  }, [locale, version]);

  // Every request to open (the field, ⌘K, "/") counts up "opens". An earlier
  // query is selected at once: a frame later it would take the first letters
  // typed into the open dialog with it.
  useEffect(() => {
    load();
    const d = dialog.current;
    if (!d) return;
    if (!d.open) d.showModal();
    // What was typed while the dialog was loading (docs-search.tsx).
    const typed = early.current;
    early.current = undefined;
    if (typed) setQuery(typed);
    else input.current?.select();
  }, [opens, load, early]);

  const { results, terms } = useMemo(() => (index ? searchDocs(index, query, prefix) : { results: [] as SearchHit[], terms: [] as string[] }), [index, query, prefix]);
  const suggestions = useMemo(() => (index && query.trim() && !results.length ? suggest(index, query) : []), [index, query, results.length]);

  // The statistics count a query once it has settled: 1.2 s after the last
  // keystroke, or when a result is opened – each term once per page view.
  const report = useCallback(() => {
    const term = searchTerm(query);
    if (!term || !index || reported.current.has(term)) return;
    reported.current.add(term);
    track("search", { term, results: resultBucket(results.length), lang: locale });
    if (misses && !results.length && !looksSensitive(term))
      fetch("/api/search-misses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term, lang: locale }),
        credentials: "omit",
        keepalive: true,
      }).catch(() => {});
  }, [query, index, results, locale, misses]);
  useEffect(() => {
    const timer = setTimeout(report, 1200);
    return () => clearTimeout(timer);
  }, [report]);

  // The arrow keys and a changed query bring the selected result into view
  // (the focus stays in the field, so the browser does not); the pointer
  // never moves the list.
  const move = (i: number) => {
    setActive(i);
    document.getElementById(optionId(i))?.scrollIntoView({ block: "nearest" });
  };
  const close = () => dialog.current?.close();
  const go = (hit: { href: string; slug: string }) => {
    report();
    track("search-open", { slug: hit.slug }).then(() => {
      close();
      const url = new URL(hit.href, location.href);
      // Same page: jump without reloading, and light the heading up again
      // even when it is the one already shown.
      if (url.pathname === location.pathname && url.hash) {
        if (location.hash === url.hash) {
          history.replaceState(null, "", url.pathname);
        }
        location.hash = url.hash;
      } else location.assign(hit.href);
    });
  };

  const typed = query.trim().length > 0;
  const flo = floOn && typed;
  const count = results.length + (flo ? 1 : 0);
  const listed = typed && count > 0;
  const floIndex = results.length;
  // Opens Flo with the query in its box – sent only when the reader sends it.
  // It counts as a search like any other (lib/track.ts), not as a question.
  const toFlo = () => {
    close();
    askFlo(query);
  };
  // A prefilled issue on GitHub for a search that found nothing – the term
  // only if it does not look personal.
  const term = query.trim().slice(0, 80);
  const issue = docsIssueUrl({
    title: looksSensitive(term) ? t("Doku: nichts gefunden", "Docs: nothing found") : t(`Doku: nichts gefunden zu „${term}“`, `Docs: nothing found for “${term}”`),
    page: t("Suche in der Dokumentation", "Search in the documentation"),
    kind: "Something is missing",
  });

  const allPages = (
    <a href={`${prefix || ""}/#alle-seiten`} onClick={close}>
      {t("Alle Seiten ansehen", "Browse all pages")} <Icon path={ARROW_RIGHT} size={14} aria-hidden="true" />
    </a>
  );

  return (
      <dialog
        ref={dialog}
        className={s.searchDialog}
        aria-label={t("Dokumentation durchsuchen", "Search the documentation")}
        onClick={(e) => {
          // A click on the backdrop closes it.
          if (e.target === dialog.current) close();
        }}
        onClose={() => report()}
      >
        <div className={s.searchPanel}>
          <div className={s.searchField}>
            <Icon path={MAGNIFYING_GLASS} size={18} aria-hidden="true" />
            <input
              ref={input}
              type="search"
              role="combobox"
              autoComplete="off"
              spellCheck={false}
              placeholder={t("Wonach suchst du? Etwa „Kanban“ oder „Backup“", "What are you looking for? E.g. “kanban” or “backup”")}
              aria-label={t("Suchbegriff", "Search term")}
              aria-expanded={listed}
              aria-controls={listed ? LISTBOX_ID : undefined}
              aria-activedescendant={listed && active < count ? optionId(active) : undefined}
              aria-autocomplete="list"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                move(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                  if (!count) return;
                  e.preventDefault();
                  move((active + (e.key === "ArrowDown" ? 1 : -1) + count) % count);
                } else if (e.key === "Home" && count && e.ctrlKey) {
                  e.preventDefault();
                  move(0);
                } else if (e.key === "End" && count && e.ctrlKey) {
                  e.preventDefault();
                  move(count - 1);
                } else if (e.key === "Enter" && results[active]) {
                  e.preventDefault();
                  go(results[active]);
                } else if (e.key === "Enter" && flo && active === floIndex) {
                  e.preventDefault();
                  toFlo();
                } else if (e.key === "Enter") report();
              }}
            />
            <button type="button" className={s.searchClose} onClick={close}>
              <kbd aria-hidden="true">Esc</kbd>
              <span>{t("Schließen", "Close")}</span>
            </button>
          </div>
          {listed && (
            <ul className={s.hits} role="listbox" id={LISTBOX_ID} aria-label={t("Treffer", "Results")}>
              {results.map((hit, i) => (
                <li key={hit.href} role="presentation">
                  <a
                    role="option"
                    id={optionId(i)}
                    aria-selected={i === active}
                    href={hit.href}
                    tabIndex={-1}
                    onClick={(e) => {
                      e.preventDefault();
                      go(hit);
                    }}
                    onMouseMove={() => setActive(i)}
                  >
                    <span className={s.crumb}>
                      {hit.section ? (
                        <>
                          <span>{hit.page}</span>
                          {hit.parent && hit.parent !== hit.section && <span>{hit.parent}</span>}
                          <strong>
                            <Marked text={hit.section} terms={terms} />
                          </strong>
                        </>
                      ) : (
                        <>
                          <span>{hit.group}</span>
                          <strong>
                            <Marked text={hit.page} terms={terms} />
                          </strong>
                        </>
                      )}
                    </span>
                    {hit.snippet && (
                      <span className={s.snippet}>
                        <Marked text={hit.snippet} terms={terms} />
                      </span>
                    )}
                  </a>
                </li>
              ))}
              {flo && (
                <li role="presentation">
                  <a
                    role="option"
                    id={optionId(floIndex)}
                    aria-selected={active === floIndex}
                    href="#"
                    tabIndex={-1}
                    className={s.floHit}
                    onClick={(e) => {
                      e.preventDefault();
                      toFlo();
                    }}
                    onMouseMove={() => setActive(floIndex)}
                  >
                    <FloOtter size={22} small className={s.floHitIcon} />
                    <span className={s.crumb}>
                      <strong>
                        {t("Flo fragen:", "Ask Flo:")} {query.trim()}
                      </strong>
                    </span>
                  </a>
                </li>
              )}
            </ul>
          )}
          {typed && !results.length && (
            <div className={s.noResults} role="status" ref={notice}>
              {!index ? (
                <>
                  {busy || failed === null ? <p>{t("Lädt …", "Loading …")}</p> : <p title={failed}>{t("Die Suche ist gerade nicht erreichbar.", "Search is not available right now.")}</p>}
                  {/* Stays while it loads again, and the focus with it. */}
                  {failed !== null && (
                    <p className={s.noResultsLinks}>
                      {/* Safari gives a clicked button no focus. */}
                      <button type="button" onClick={(e) => (e.currentTarget.focus(), load())}>
                        {t("Erneut versuchen", "Try again")}
                      </button>
                      {allPages}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p>
                    <strong>{t(`Nichts gefunden zu „${query.trim()}“.`, `Nothing found for “${query.trim()}”.`)}</strong>
                  </p>
                  {suggestions.length > 0 && (
                    <p className={s.suggestions}>
                      {t("Meintest du", "Did you mean")}{" "}
                      {suggestions.map((q, i) => (
                        <span key={q}>
                          {i > 0 && ", "}
                          <button type="button" onClick={() => (setQuery(q), setActive(0), input.current?.focus())}>
                            {q}
                          </button>
                        </span>
                      ))}
                      ?
                    </p>
                  )}
                  <p className={s.noResultsLinks}>
                    {allPages}
                    <a href={issue} target="_blank" rel="noreferrer" data-umami-event="outbound" data-umami-event-target="github">
                      {t("Fehlt etwas? Issue auf GitHub öffnen", "Something missing? Open an issue on GitHub")}
                      <span className="sr-only"> ({t("öffnet in neuem Tab", "opens in a new tab")})</span>
                    </a>
                  </p>
                </>
              )}
            </div>
          )}
          {!typed && (
            <div className={s.searchStart}>
              <p>{t("Beliebt", "Popular")}</p>
              <ul>
                {popular.map((page) => (
                  <li key={page.slug}>
                    <a href={`${prefix}/${page.slug}`}>{page.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className={s.searchKeys} aria-hidden="true">
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> {t("auswählen", "select")}
            </span>
            <span>
              <kbd>↵</kbd> {t("öffnen", "open")}
            </span>
            <span>
              <kbd>Esc</kbd> {t("schließen", "close")}
            </span>
          </p>
        </div>
      </dialog>
  );
}
