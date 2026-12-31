// The site's navigation and search over the fetched pages: every page sits
// in the sidebar (lib/docs.ts), the search finds sections, typos get
// suggestions, the start page's links lead somewhere, and old anchors of
// the split pages (content/anchor-map.json) resolve. The content's own
// checks (old pages complete, word limits, keywords) live in flowplan.
import { test } from "node:test";
import assert from "node:assert/strict";
import { docAnchors, docAreas, docKeywords, docMarkdown, docSearchIndex, docSlugs, loadDoc } from "../lib/docs";
import { resolveAnchor } from "../lib/anchors";
import { editDistance, searchDocs, sentence, suggest } from "../lib/search";
import { LOCALES, type Locale } from "../lib/i18n";

const idsOn = (slug: string, locale: Locale) => new Set([...loadDoc(slug, locale)!.html.matchAll(/<h\d id="([^"]+)"/g)].map((m) => m[1]));

test("old anchors resolve, also in the other language", () => {
  const rows = docAnchors("documents");
  assert.ok(rows && rows.length >= 25);
  assert.deepEqual(resolveAnchor(rows, "text-formatieren", "de"), { slug: "formatting", id: "text-formatieren" });
  assert.deepEqual(resolveAnchor(rows, "format-text", "en"), { slug: "formatting", id: "format-text" });
  // A German anchor on an English address leads to the English heading.
  assert.deepEqual(resolveAnchor(rows, "text-formatieren", "en"), { slug: "formatting", id: "format-text" });
  assert.deepEqual(resolveAnchor(docAnchors("offline-and-apps"), "desktop-app-fuer-macos-windows-und-linux", "de"), { slug: "desktop-app", id: "" });
  assert.equal(resolveAnchor(rows, "gibt-es-nicht", "de"), null);
  assert.equal(resolveAnchor(undefined, "x", "de"), null);
});

test("every page sits in one group of one area, and keywords stay out of the Markdown", () => {
  for (const locale of LOCALES) {
    const areas = docAreas(locale);
    assert.deepEqual(areas.map((a) => a.id), ["use", "extend", "run"]);
    const listed = areas.flatMap((a) => a.groups.flatMap((g) => g.pages.map((p) => p.slug)));
    assert.deepEqual([...listed].sort(), [...docSlugs].sort());
  }
  assert.ok(docKeywords("views", "en").includes("kanban"));
  // Front matter stays out of the Markdown served to tools.
  assert.doesNotMatch(docMarkdown("views", "de"), /^---|keywords:/);
});

// ---- Search over sections

const index = { de: docSearchIndex("de"), en: docSearchIndex("en") };

test("the search index has sections with their level-2 heading, and page keywords", () => {
  const formatting = index.de.find((p) => p.slug === "formatting")!;
  assert.ok(formatting.sections.some((s) => s.id === "text-formatieren" && !s.parent));
  assert.ok(formatting.sections.some((s) => s.text === "Spoiler" && s.parent === "Text formatieren"));
  assert.ok(index.en.find((p) => p.slug === "views")!.tags.includes("kanban"));
  // Lazy and still reasonable in size.
  for (const locale of LOCALES) {
    const kb = Buffer.byteLength(JSON.stringify(index[locale])) / 1024;
    assert.ok(kb < 3200, `${locale}: ${Math.round(kb)} KB`);
  }
});

test("the releases are found under the name of the website's news as well", () => {
  for (const [locale, words] of [["en", ["what's new", "all releases", "changelog"]], ["de", ["was ist neu", "neuigkeiten", "alle versionen"]]] as [Locale, string[]][])
    for (const word of words) assert.ok(searchDocs(index[locale], word).results.slice(0, 3).some((r) => r.slug === "whats-new" && !r.section), `${locale}: ${word}`);
});

test("search finds sections with page and section, and keywords lead to pages", () => {
  const { results } = searchDocs(index.en, "kanban");
  assert.equal(results[0].slug, "views", "Kanban → views");
  assert.equal(searchDocs(index.de, "notion").results[0].slug, "migrate");
  const spoiler = searchDocs(index.en, "spoiler", "/en").results.find((r) => r.section === "Spoiler")!;
  assert.equal(spoiler.href, "/en/formatting#spoiler");
  assert.equal(spoiler.page, "Formatting, callouts and captions");
  assert.equal(spoiler.parent, "Format text");
  assert.ok(spoiler.snippet && spoiler.snippet.length < 260);
  // Synonyms still work.
  assert.ok(searchDocs(index.de, "login").results.some((r) => r.slug === "sign-in"));
});

test("the matching sentence is the snippet", () => {
  assert.equal(sentence("Erster Satz. Hier steht Kanban drin. Dritter Satz.", ["kanban"]), "… Hier steht Kanban drin. …");
  assert.equal(sentence("Nur ein Satz mit Board.", ["board"]), "Nur ein Satz mit Board.");
  assert.equal(sentence("Nichts", ["x"]), undefined);
});

test("a typo finds suggestions that have results", () => {
  assert.equal(editDistance("kanbna", "kanban"), 1);
  assert.equal(editDistance("pasword", "password"), 1);
  assert.ok(editDistance("abc", "xyzuvw") > 2);
  assert.equal(searchDocs(index.en, "kanbna").results.length, 0);
  assert.ok(suggest(index.en, "kanbna").includes("kanban"));
  assert.ok(suggest(index.de, "whitebaord").includes("whiteboard"));
  assert.deepEqual(suggest(index.en, "qqqqqqqq"), []);
});

test("the start page's tasks and popular pages lead to existing pages and headings", async () => {
  const { TASKS, POPULAR } = await import("../lib/home");
  for (const slug of POPULAR) assert.ok(docSlugs.includes(slug), slug);
  for (const task of TASKS)
    for (const locale of LOCALES) {
      assert.ok(docSlugs.includes(task.slug), task.slug);
      if (task.hash) assert.ok(idsOn(task.slug, locale).has(task.hash[locale === "en" ? 1 : 0]), `${locale}: ${task.slug}#${task.hash}`);
    }
  assert.ok(TASKS.length >= 8 && TASKS.length <= 12);
});
