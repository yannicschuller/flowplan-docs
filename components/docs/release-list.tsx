import type { Release } from "@/lib/changelog";
import { translate, type Locale } from "@/lib/i18n";
import s from "./docs.module.css";

// Releases with their entries, and the list "On this page" that goes with
// them – shared by "All releases" and its pages per month. The entries are
// in English.
export const releaseDate = (iso: string, locale: Locale) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale === "de" ? "de-DE" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
export const monthTitle = (month: string, locale: Locale) =>
  new Date(`${month}-15T12:00:00Z`).toLocaleDateString(locale === "de" ? "de-DE" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export function ReleaseList({ releases, locale }: { releases: Release[]; locale: Locale }) {
  const t = translate(locale);
  return releases.map((release) => (
    <section key={release.id} aria-labelledby={release.id}>
      <h2 id={release.id}>
        <a className="anchor" href={`#${release.id}`} aria-hidden="true" tabIndex={-1}>
          #
        </a>
        {release.version} <span className={s.releaseDate}>{releaseDate(release.date, locale)}</span>
      </h2>
      <ul lang="en">
        {release.entries.map((entry, i) => (
          <li key={entry.commit?.hash ?? i}>
            <span dangerouslySetInnerHTML={{ __html: entry.html }} />
            {entry.commit && (
              <>
                {" "}
                <a className={s.commit} href={entry.commit.url} rel="noopener">
                  <span className="sr-only">{t("Commit ", "Commit ")}</span>
                  {entry.commit.hash.slice(0, 7)}
                </a>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className={s.releaseMeta}>
        {release.hidden > 0 &&
          t(
            `Dazu ${release.hidden} interne Änderungen (Tests, CI, README). `,
            `Plus ${release.hidden} internal change${release.hidden === 1 ? "" : "s"} (tests, CI, README). `,
          )}
        <a href={release.url} rel="noopener">
          {t(`${release.version} auf GitHub`, `${release.version} on GitHub`)}
        </a>
      </p>
    </section>
  ));
}

type Entry = { id: string; text: string };
export function ReleaseToc({ entries, where, locale }: { entries: Entry[]; where: "side" | "inline"; locale: Locale }) {
  const t = translate(locale);
  if (entries.length < 3) return null;
  const list = (
    <ol data-toc={where}>
      {entries.map((entry) => (
        <li key={entry.id} data-depth={2}>
          <a href={`#${entry.id}`}>{entry.text}</a>
        </li>
      ))}
    </ol>
  );
  return where === "inline" ? (
    <details className={s.tocInline}>
      <summary>{t("Auf dieser Seite", "On this page")}</summary>
      {list}
    </details>
  ) : (
    <aside className={s.toc} aria-label={t("Auf dieser Seite", "On this page")}>
      <p>{t("Auf dieser Seite", "On this page")}</p>
      {list}
    </aside>
  );
}

// The entries come from the commits, so they are English on the German page too.
export const EnglishNote = ({ locale }: { locale: Locale }) =>
  locale === "de" ? (
    <aside className={s.untranslated} role="note">
      Die Einträge stammen aus den Commits und sind deshalb auf Englisch.
    </aside>
  ) : null;
