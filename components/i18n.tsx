"use client";
// The language in the browser: provided by the root layout, switchable.
// The choice is a cookie for a year – on flowplan.org shared by the website,
// the docs and the app – and the page reloads in the new language.
import { createContext, useContext } from "react";
import { LOCALE_COOKIE, translate, type Locale } from "@/lib/i18n";
import { track } from "@/lib/track";

const LocaleContext = createContext<Locale>("de");
// "/de", "/en", "/fr" or "/zh" when the address fixes the language, otherwise "".
const PrefixContext = createContext("");

export function LocaleProvider({ locale, prefix = "", children }: { locale: Locale; prefix?: string; children: React.ReactNode }) {
  return (
    <LocaleContext.Provider value={locale}>
      <PrefixContext.Provider value={prefix}>{children}</PrefixContext.Provider>
    </LocaleContext.Provider>
  );
}
export function usePrefix() {
  return useContext(PrefixContext);
}
export function useLocale() {
  return useContext(LocaleContext);
}
export function useT() {
  return translate(useContext(LocaleContext));
}
export function setLocale(locale: Locale) {
  const domain = /(^|\.)flowplan\.org$/.test(location.hostname) ? "; domain=flowplan.org" : "";
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax${domain}`;
  // On an address with a fixed language, go to the same page in the other
  // one – also from a translated page under /fr or /zh (lib/i18n.ts). Setting
  // the path keeps the query (table-filter.tsx) and the heading.
  const { pathname } = location;
  const other = pathname.replace(/^\/(de|en|fr|zh)(?=\/|$)/, `/${locale}`);
  if (other !== pathname) location.pathname = other;
  else location.reload();
}
// "DE · EN": the other language is a button. current: null under /fr and
// /zh, where both lead somewhere.
export function LanguageSwitch({ className, current }: { className?: string; current: Locale | null }) {
  const locale = useLocale();
  // Counted before the page reloads in the other language (lib/track.ts).
  const choose = (l: Locale) => l !== current && track("language", { to: l }).then(() => setLocale(l));
  return (
    <span className={className} role="group" aria-label={locale === "de" ? "Sprache" : "Language"}>
      {(["de", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === current}
          title={l === "de" ? "Deutsch" : "English"}
          onClick={() => choose(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </span>
  );
}
