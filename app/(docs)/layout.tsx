import { DocsNav } from "@/components/docs/docs-nav";
import { DocsSearch } from "@/components/docs/docs-search";
import { NotFoundEvent } from "@/components/docs/not-found-event";
import { docAreas, docTitle, searchIndexVersion } from "@/lib/docs";
import { POPULAR } from "@/lib/home";
import { missesEnabled } from "@/lib/search-misses";
import { localePrefix, pageLocale, requestLocale } from "@/lib/i18n-server";
import { translate } from "@/lib/i18n";
import { SiteFooter, SiteHeader } from "@/components/docs/site-frame";
import s from "@/components/docs/docs.module.css";
import { fetchStatusSummary } from "@/lib/status";
import { askUrl } from "@/lib/flo";
import { FloEntry } from "@/components/docs/flo-entry";
import { SiteBanner } from "@/components/site-banner";
import { bannersUrl, fetchBanners } from "@/lib/banners";
import { imprintUrl, marketplaceUrl, privacyUrl, statusUrl } from "@/lib/links";

// The documentation in the website's frame (site-frame.tsx): its header and
// footer around the sidebar and the page.
export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const locale = await requestLocale();
  const t = translate(locale);
  const prefix = await localePrefix();
  const imprint = imprintUrl(),
    privacy = privacyUrl(),
    marketplace = marketplaceUrl(),
    status = statusUrl(),
    ask = askUrl();
  // The services' state next to the link; null shows the plain link. The
  // announcement bar's banners come from the website (lib/banners.ts), in
  // the page's own language on /fr and /zh.
  const banners = bannersUrl();
  const [summary, bannerList] = await Promise.all([status ? fetchStatusSummary() : null, banners ? fetchBanners((await pageLocale()) ?? locale, banners) : []]);
  return (
    <div className={s.root}>
      <a href="#inhalt" className={s.skip}>
        {t("Zum Inhalt", "Skip to content")}
      </a>
      {banners && bannerList.length > 0 && <SiteBanner banners={bannerList} site="docs" eventUrl={`${banners}/api/banners/event`} />}
      <SiteHeader
        locale={locale}
        prefix={prefix}
        marketplace={marketplace}
        search={<DocsSearch version={searchIndexVersion()} popular={POPULAR.map((slug) => ({ slug, title: docTitle(slug, locale) }))} misses={missesEnabled()} className={s.search} />}
      />
      <div className={s.shell}>
        <DocsNav areas={docAreas(locale)} />
        {children}
      </div>
      <SiteFooter locale={locale} prefix={prefix} marketplace={marketplace} status={status} summary={summary} imprint={imprint} privacy={privacy} />
      {/* „Frag Flo“: the button shows only when the service answers (lib/flo.ts). */}
      {ask && <FloEntry askUrl={ask} />}
      {/* Counts a 404 (app/not-found.tsx marks it): here rather than in
          not-found.tsx, whose own client components would be a second copy
          of this layout's chunk in every page. */}
      <NotFoundEvent />
    </div>
  );
}
