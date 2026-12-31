import type { Metadata } from "next";
import { CHANGELOG_URL, NEWEST, releaseMonths, releases } from "@/lib/changelog";
import { WHATS_NEW, whatsNewTitle } from "@/lib/docs";
import { localePrefix, requestLocale } from "@/lib/i18n-server";
import { translate, type Locale } from "@/lib/i18n";
import { absolute, jsonLd, pageAlternates, socialMetadata } from "@/lib/seo";
import s from "@/components/docs/docs.module.css";
import { TocSpy } from "@/components/docs/page-tools";
import { EnglishNote, monthTitle, ReleaseList, ReleaseToc } from "@/components/docs/release-list";
import { ReleaseRedirect } from "@/components/docs/release-redirect";

// "Alle Versionen" / "All releases": the newest releases from the app's
// CHANGELOG.md, read at build time (scripts/app-files.mjs), and links to the
// others on their month's page ([month]/page.tsx).
const path = `/${WHATS_NEW.slug}`;
const description = (locale: Locale) =>
  translate(locale)(
    "Was sich in jeder Flowplan-Version geändert hat, die neueste zuerst – aus dem Changelog der App.",
    "What changed in every Flowplan release, newest first – from the app's changelog.",
  );

export async function generateMetadata(): Promise<Metadata> {
  const locale = await requestLocale();
  const title = whatsNewTitle(locale);
  return {
    title,
    description: description(locale),
    alternates: { ...pageAlternates(path, locale), types: undefined },
    ...socialMetadata({ title, description: description(locale), path, locale }),
  };
}

export default async function WhatsNewPage() {
  const [locale, prefix] = await Promise.all([requestLocale(), localePrefix()]);
  const t = translate(locale);
  const all = releases();
  const newest = all.slice(0, NEWEST);
  const months = releaseMonths(all.slice(NEWEST));
  const structured = {
    "@type": "WebPage",
    name: whatsNewTitle(locale),
    description: description(locale),
    inLanguage: locale,
    url: absolute(`/${locale}${path}`),
    ...(all[0] ? { dateModified: all[0].date } : {}),
  };
  const older = t("Ältere Versionen", "Older releases");
  const toc = [...newest.map((r) => ({ id: r.id, text: r.version })), ...(months.length ? [{ id: "older", text: older }] : [])];
  return (
    <main className={s.main} id="inhalt">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <article className={s.article}>
        <p className={s.eyebrow}>{t("Dokumentation", "Documentation")}</p>
        <h1 className={s.title}>{whatsNewTitle(locale)}</h1>
        <p className={s.lead}>{description(locale)}</p>
        <EnglishNote locale={locale} />
        <ReleaseToc entries={toc} where="inline" locale={locale} />
        <div className={s.prose}>
          {all.length === 0 && <p>{t("Noch keine Versionen.", "No releases yet.")}</p>}
          <ReleaseList releases={newest} locale={locale} />
          {months.length > 0 && (
            <section aria-labelledby="older">
              <h2 id="older">
                <a className="anchor" href="#older" aria-hidden="true" tabIndex={-1}>
                  #
                </a>
                {older}
              </h2>
              {months.map((month) => (
                <section key={month.id} aria-labelledby={`month-${month.id}`}>
                  <h3 id={`month-${month.id}`}>
                    <a href={`${prefix}${path}/${month.id}`}>{monthTitle(month.id, locale)}</a>
                  </h3>
                  <ul className={s.releaseLinks}>
                    {month.releases.map((release) => (
                      <li key={release.id}>
                        <a id={release.id} href={`${prefix}${path}/${month.id}#${release.id}`} data-release="">
                          {release.version}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </section>
          )}
        </div>
        <TocSpy slug={WHATS_NEW.slug} />
        <ReleaseRedirect />
        <p className={s.meta}>
          <a href={CHANGELOG_URL} rel="noopener">
            {t("Vollständiger Changelog auf GitHub", "Full changelog on GitHub")}
          </a>
        </p>
      </article>
      <ReleaseToc entries={toc} where="side" locale={locale} />
    </main>
  );
}
