import {
  BookOpen,
  CaretDown,
  DeviceMobile,
  Gear,
  PlayCircle,
  Sparkle,
  SquaresFour,
  Storefront,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand-mark";
import { LanguageSwitch } from "@/components/i18n";
import { whatsNewTitle } from "@/lib/docs";
import { isPageLocale, translate, type Locale } from "@/lib/i18n";
import { appUrl, DISCORD_URL, GITHUB_URL, SPONSOR_URL, TRANSLATE_URL, websiteUrl } from "@/lib/links";
import type { StatusState } from "@/lib/status";
import { trackAttrs } from "@/lib/track";
import { HeaderMenus } from "./header-menus";
import s from "./docs.module.css";

// The page frame shared with the website (flowplan-website,
// components/landing/shell.tsx and landing.tsx): its floating glass header
// – "Produkt ▾ · Selbst hosten · Ressourcen ▾ · Preise", the docs search,
// DE · EN, signing in and up – and its footer. Static links to the website
// in the reader's language; the two menus are <details> elements, so they
// open without JavaScript (header-menus.tsx only closes them on a click
// elsewhere or Escape). Rendered on the server.

// The website's comparison pages, the second column of "Ressourcen".
const COMPARISONS: [slug: string, name: string][] = [
  ["notion-alternative", "Notion"],
  ["appflowy-alternative", "AppFlowy"],
  ["anki-alternative", "Anki"],
  ["goodnotes-alternative", "GoodNotes"],
  ["obsidian-alternative", "Obsidian"],
  ["evernote-alternative", "Evernote"],
  ["confluence-alternative", "Confluence"],
  ["trilium-alternative", "Trilium"],
];

type MenuItem = { key: string; href: string; label: string; hint: string; icon: Icon; current?: boolean; track?: Record<string, string> };

function Menu({ label, items, current, extra }: { label: string; items: MenuItem[]; current?: boolean; extra?: { label: string; items: { href: string; label: string }[] } }) {
  return (
    <details className={s.navMenu} data-header-menu="">
      <summary data-active={current ? "true" : undefined}>
        {label}
        <CaretDown size={12} weight="bold" aria-hidden="true" />
      </summary>
      <div className={s.navPanel} data-wide={extra ? "" : undefined}>
        <div className={s.navItems}>
          {items.map((item) => (
            <a key={item.key} href={item.href} aria-current={item.current ? "page" : undefined} {...item.track}>
              <span className={s.navIcon} aria-hidden="true">
                <item.icon size={18} />
              </span>
              <span className={s.navText}>
                <strong>{item.label}</strong>
                <small>{item.hint}</small>
              </span>
            </a>
          ))}
        </div>
        {extra && (
          <div className={s.navExtra} role="group" aria-label={extra.label}>
            <p>{extra.label}</p>
            {extra.items.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

export function SiteHeader({ locale, prefix, marketplace, search }: { locale: Locale; prefix: string; marketplace: string | null; search: ReactNode }) {
  const t = translate(locale);
  const web = `${websiteUrl()}/${locale}`;
  const de = locale === "de";
  const app = appUrl();
  const product: MenuItem[] = [
    { key: "features", href: `${web}#features`, label: t("Funktionen", "Features"), hint: t("Alles auf einen Blick", "Everything at a glance"), icon: SquaresFour },
    { key: "apps", href: `${web}/download`, label: "Apps", hint: t("iPhone, Android, Desktop", "iPhone, Android, desktop"), icon: DeviceMobile },
    { key: "demos", href: `${web}/demo`, label: "Demos", hint: t("Flowplan in Aktion", "Flowplan in action"), icon: PlayCircle },
    { key: "configurator", href: `${web}${de ? "/konfigurator" : "/configurator"}`, label: t("Konfigurator", "Configurator"), hint: t("Funktionen auswählen, die zu dir passen", "Pick the features that suit you"), icon: Gear },
  ];
  const resources: MenuItem[] = [
    { key: "docs", href: prefix || "/", label: t("Doku", "Docs"), hint: t("Anleitungen und Referenz", "Guides and reference"), icon: BookOpen, current: true },
    ...(marketplace
      ? [{ key: "marketplace", href: marketplace, label: "Marketplace", hint: t("Vorlagen aus der Community", "Templates from the community"), icon: Storefront, track: trackAttrs("outbound", { target: "marketplace" }) }]
      : []),
    { key: "whats-new", href: `${web}${de ? "/neu" : "/whats-new"}`, label: t("Neuigkeiten", "What's new"), hint: t("Was die letzten Versionen bringen", "What the latest releases bring"), icon: Sparkle },
  ];
  return (
    <header className={s.header}>
      <div className={s.bar}>
        <a href={web} className={s.brand} {...trackAttrs("outbound", { target: "website" })} aria-label={t("Flowplan, zur Startseite", "Flowplan, to the start page")}>
          <BrandMark size={28} />
          <span>flowplan</span>
        </a>
        <a href={prefix || "/"} className={s.section}>
          {t("Doku", "Docs")}
        </a>
        <HeaderMenus />
        <nav className={s.siteNav} aria-label={t("Flowplan-Website", "Flowplan website")}>
          <Menu label={t("Produkt", "Product")} items={product} />
          <a href={`${web}#self-host`}>{t("Selbst hosten", "Self-host")}</a>
          <Menu
            label={t("Ressourcen", "Resources")}
            items={resources}
            current
            extra={{ label: t("Vergleiche", "Comparisons"), items: COMPARISONS.map(([slug, name]) => ({ href: `${web}/${slug}`, label: name })) }}
          />
          <a href={`${web}${de ? "/preise" : "/pricing"}`}>{t("Preise", "Pricing")}</a>
        </nav>
        <div className={s.actions}>
          {search}
          <LanguageSwitch className={s.lang} current={isPageLocale(prefix.slice(1)) ? null : locale} />
          <a href={`${app}/login`} className={s.login} {...trackAttrs("outbound", { target: "app" })}>
            {t("Anmelden", "Sign in")}
          </a>
          <a href={`${app}/register`} className={s.register} {...trackAttrs("outbound", { target: "app" })}>
            {t("Registrieren", "Sign up")}
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({
  locale,
  prefix,
  marketplace,
  status,
  summary,
  imprint,
  privacy,
}: {
  locale: Locale;
  prefix: string;
  marketplace: string | null;
  status: string | null;
  summary: { state: StatusState } | null;
  imprint?: string;
  privacy?: string;
}) {
  const t = translate(locale);
  const web = `${websiteUrl()}/${locale}`;
  const de = locale === "de";
  const stateText: Record<StatusState, string> = {
    operational: t("Alle Systeme laufen", "All systems operational"),
    degraded: t("Verlangsamt", "Degraded performance"),
    partial_outage: t("Teilweise gestört", "Partial outage"),
    major_outage: t("Gestört", "Major outage"),
    maintenance: t("Wartung", "Maintenance"),
  };
  return (
    <footer className={s.footer}>
      <div className={s.footerTop}>
        <div className={s.footerBrand}>
          <a href={web} className={s.brand} {...trackAttrs("outbound", { target: "website" })}>
            <BrandMark size={22} />
            <span>flowplan</span>
          </a>
          <p>
            {t(
              "Dokumente, Datenbanken, Whiteboards und Journal. Open Source, betrieben in Deutschland.",
              "Documents, databases, whiteboards and journal. Open source, operated in Germany.",
            )}
          </p>
          <div className={s.footerMeta}>
            {/* The services' state (lib/status.ts); without one the plain link. */}
            {status && (
              <a
                href={status}
                rel="noopener"
                className={summary ? `${s.footerStatus} ${s.status}` : s.footerStatus}
                data-state={summary?.state}
                title={summary ? t("Status von flowplan.org", "flowplan.org status") : undefined}
                {...trackAttrs("outbound", { target: "status" })}
              >
                {summary ? (
                  <>
                    <span className={s.statusDot} aria-hidden="true" />
                    {stateText[summary.state]}
                  </>
                ) : (
                  t("Status", "Status")
                )}
              </a>
            )}
            <a href={SPONSOR_URL} rel="noopener" className={s.footerSponsor} {...trackAttrs("outbound", { target: "sponsor" })}>
              <span aria-hidden="true">♥</span> {t("Unterstützen", "Sponsor")}
            </a>
          </div>
        </div>
        <nav className={s.footerCols} aria-label={t("Weiteres", "More")}>
          <div>
            <p className={s.footerHead}>{t("Doku", "Docs")}</p>
            <a href={prefix || "/"}>{t("Übersicht", "Overview")}</a>
            <a href={`${prefix}/whats-new`}>{whatsNewTitle(locale)}</a>
            <a href={`${prefix}/first-steps`}>{t("Erste Schritte", "First steps")}</a>
            <a href={`${prefix}/installation`}>{t("Installation", "Installation")}</a>
            <a href={`${prefix}/docs-in-your-ai`}>{t("Doku in deiner KI", "Docs in your AI")}</a>
          </div>
          <div>
            <p className={s.footerHead}>{t("Produkt", "Product")}</p>
            <a href={web} {...trackAttrs("outbound", { target: "website" })}>
              flowplan.org
            </a>
            <a href={`${web}/download`} {...trackAttrs("outbound", { target: "website" })}>
              {t("Desktop-Apps", "Desktop apps")}
            </a>
            <a href={`${web}${de ? "/preise" : "/pricing"}`} {...trackAttrs("outbound", { target: "website" })}>
              {t("Preise", "Pricing")}
            </a>
            {marketplace && (
              <a href={marketplace} {...trackAttrs("outbound", { target: "marketplace" })}>
                Marketplace
              </a>
            )}
            <a href={`${web}${de ? "/neu" : "/whats-new"}`} {...trackAttrs("outbound", { target: "website" })}>
              {t("Neuigkeiten", "What's new")}
            </a>
          </div>
          <div>
            <p className={s.footerHead}>Community</p>
            <a href={DISCORD_URL} rel="noopener" {...trackAttrs("outbound", { target: "discord" })}>
              Discord
            </a>
            <a href={GITHUB_URL} rel="noopener" {...trackAttrs("outbound", { target: "github" })}>
              GitHub
            </a>
            <a href={TRANSLATE_URL} rel="noopener" {...trackAttrs("outbound", { target: "translate" })}>
              {t("Beim Übersetzen helfen", "Help translate")}
            </a>
          </div>
        </nav>
      </div>
      <div className={s.footerBottom}>
        <a href={`${GITHUB_URL}/blob/main/LICENSE`} rel="noopener" {...trackAttrs("outbound", { target: "github" })}>
          {t("Freie Software unter der AGPL-3.0", "Free software under the AGPL-3.0")}
        </a>
        {imprint && <a href={imprint}>{t("Impressum", "Legal notice")}</a>}
        {privacy && <a href={privacy}>{t("Datenschutz", "Privacy")}</a>}
      </div>
    </footer>
  );
}
