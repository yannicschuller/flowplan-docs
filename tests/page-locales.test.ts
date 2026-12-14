// Single pages in a further language (#367, PAGE_LOCALES in lib/i18n.ts):
// /fr/first-steps and /zh/first-steps, the rest of the site in English.
import { test } from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { hasTranslation, loadDoc, loadTranslation, pageTranslations, translationMarkdown, translationSource } from "../lib/docs";
import { PAGE_LOCALES, PAGE_LOCALE_NOTES } from "../lib/i18n";
import { LOCALE_HEADER, PAGE_LOCALE_HEADER } from "../lib/i18n-server";
import { proxy } from "../proxy";

test("pages in a further language load with their own title, in the English place", () => {
  for (const lang of PAGE_LOCALES) {
    assert.ok(hasTranslation("first-steps", lang), lang);
    assert.ok(translationSource("first-steps", lang).endsWith(`/${lang}/first-steps.md`), lang);
    const doc = loadTranslation("first-steps", lang)!;
    const english = loadDoc("first-steps", "en")!;
    assert.notEqual(doc.title, english.title, `${lang}: own title`);
    assert.ok(doc.summary.length > 20 && doc.toc.length >= 1, lang);
    assert.equal(doc.group, english.group, "same place in the navigation");
    assert.match(translationMarkdown("first-steps", lang)!, /^# /m);
    assert.ok(PAGE_LOCALE_NOTES[lang].only && PAGE_LOCALE_NOTES[lang].missing);
  }
  assert.deepEqual(pageTranslations("first-steps"), PAGE_LOCALES);
  assert.deepEqual(pageTranslations("databases"), []);
  assert.equal(loadTranslation("databases", "fr"), null);
  assert.equal(hasTranslation("no-such-page", "fr"), false);
});

test("/fr and /zh are English addresses that know their language", () => {
  const rewrite = (path: string) => {
    const res = proxy(new NextRequest(`http://docs.test${path}`, { headers: { [PAGE_LOCALE_HEADER]: "zh" } }));
    return {
      to: res.headers.get("x-middleware-rewrite"),
      locale: res.headers.get(`x-middleware-request-${LOCALE_HEADER}`),
      page: res.headers.get(`x-middleware-request-${PAGE_LOCALE_HEADER}`),
    };
  };
  assert.deepEqual(rewrite("/fr/first-steps"), { to: "http://docs.test/first-steps", locale: "en", page: "fr" });
  assert.deepEqual(rewrite("/zh/databases"), { to: "http://docs.test/databases", locale: "en", page: "zh" });
  assert.deepEqual(rewrite("/fr/first-steps.md"), { to: "http://docs.test/markdown/first-steps", locale: "en", page: "fr" });
  assert.deepEqual(rewrite("/de/first-steps"), { to: "http://docs.test/first-steps", locale: "de", page: null }, "a sent header is dropped");
});
