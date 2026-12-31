import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CHANGELOG_URL, releaseMonths } from "@/lib/changelog";
import { WHATS_NEW, whatsNewTitle } from "@/lib/docs";
import { localePrefix, requestLocale } from "@/lib/i18n-server";
import { translate, type Locale } from "@/lib/i18n";
import { absolute, jsonLd, pageAlternates, socialMetadata } from "@/lib/seo";
import s from "@/components/docs/docs.module.css";
import { TocSpy } from "@/components/docs/page-tools";
import { EnglishNote, monthTitle, ReleaseList, ReleaseToc } from "@/components/docs/release-list";

// Every release of one month (/whats-new/2026-12). The newest ones are on
// "All releases" as well; a link to a release here stays right.
type Params = { params: Promise<{ month: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => releaseMonths().map(({ id }) => ({ month: id }));

const title = (month: string, locale: Locale) => translate(locale)(`Versionen im ${monthTitle(month, locale)}`, `Releases in ${monthTitle(month, locale)}`);
const description = (month: string, locale: Locale) =>
  translate(locale)(
    `Was sich in den Flowplan-Versionen vom ${monthTitle(month, locale)} geändert hat, die neueste zuerst.`,
    `What changed in Flowplan's releases of ${monthTitle(month, locale)}, newest first.`,
  );

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { month } = await params;
  const locale = await requestLocale();
  const path = `/${WHATS_NEW.slug}/${month}`;
  return {
    title: title(month, locale),
    description: description(month, locale),
    alternates: { ...pageAlternates(path, locale), types: undefined },
    ...socialMetadata({ title: title(month, locale), description: description(month, locale), path, image: `/${WHATS_NEW.slug}`, locale }),
  };
}

export default async function ReleaseMonthPage({ params }: Params) {
  const { month: id } = await params;
  const [locale, prefix] = await Promise.all([requestLocale(), localePrefix()]);
  const t = translate(locale);
  const months = releaseMonths();
  const at = months.findIndex((m) => m.id === id);
  if (at < 0) notFound();
  const month = months[at];
  const [newer, older] = [months[at - 1], months[at + 1]];
  const overview = `${prefix}/${WHATS_NEW.slug}`;
  const structured = {
    "@graph": [
      {
        "@type": "WebPage",
        name: title(id, locale),
        description: description(id, locale),
        inLanguage: locale,
        url: absolute(`/${locale}/${WHATS_NEW.slug}/${id}`),
        dateModified: month.releases[0].date,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: whatsNewTitle(locale), item: absolute(`/${locale}/${WHATS_NEW.slug}`) },
          { "@type": "ListItem", position: 2, name: title(id, locale), item: absolute(`/${locale}/${WHATS_NEW.slug}/${id}`) },
        ],
      },
    ],
  };
  const toc = month.releases.map((r) => ({ id: r.id, text: r.version }));
  return (
    <main className={s.main} id="inhalt">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <article className={s.article}>
        <p className={s.eyebrow}>
          <a href={overview}>{whatsNewTitle(locale)}</a>
        </p>
        <h1 className={s.title}>{title(id, locale)}</h1>
        <p className={s.lead}>{description(id, locale)}</p>
        <EnglishNote locale={locale} />
        <ReleaseToc entries={toc} where="inline" locale={locale} />
        <div className={s.prose}>
          <ReleaseList releases={month.releases} locale={locale} />
        </div>
        <TocSpy slug={`${WHATS_NEW.slug}/${id}`} />
        <p className={s.meta}>
          <a href={CHANGELOG_URL} rel="noopener">
            {t("Vollständiger Changelog auf GitHub", "Full changelog on GitHub")}
          </a>
        </p>
        <nav className={s.pager} aria-label={t("Weitere Monate", "More months")}>
          <a href={newer ? `${overview}/${newer.id}` : overview} data-dir="prev">
            <span className={s.cardIcon} aria-hidden="true">
              <ArrowLeft size={18} />
            </span>
            <span>
              <small>{t("Neuer", "Newer")}</small>
              {newer ? monthTitle(newer.id, locale) : whatsNewTitle(locale)}
            </span>
          </a>
          {older && (
            <a href={`${overview}/${older.id}`} data-dir="next">
              <span className={s.cardIcon} aria-hidden="true">
                <ArrowRight size={18} />
              </span>
              <span>
                <small>{t("Älter", "Older")}</small>
                {monthTitle(older.id, locale)}
              </span>
            </a>
          )}
        </nav>
      </article>
      <ReleaseToc entries={toc} where="side" locale={locale} />
    </main>
  );
}
