// The reference pages and the page furniture of wave 2: tables written from
// the reference data (lib/reference.ts), the filter, reading time, "new"
// sections, previous/next and related pages. Whether the pages and
// content/reference.json are complete is checked in flowplan (docs/).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  areaPages,
  docAreas,
  docMarkdown,
  docSlugs,
  freshSections,
  frontMatter,
  loadDoc,
  neighbours,
  readingMinutes,
  relatedPages,
  WORDS_PER_MINUTE,
} from "../lib/docs";
import { envRows, firstSentence, REFERENCE, slashMarkdown } from "../lib/reference";
import { filterWords, normalizeFilter, rowMatches } from "../lib/table-filter";
import { LOCALES } from "../lib/i18n";

// ---- "/" menu

test("{{reference:slash}} writes a row per entry of the menu", () => {
  for (const locale of LOCALES) {
    const md = slashMarkdown(locale);
    const i = locale === "de" ? 0 : 1;
    for (const c of REFERENCE.slash.commands) assert.ok(md.includes(`| ${c.name[i]} |`), `${locale}: ${c.id}`);
  }
  // Conditions stay with their entries; keywords become /words, words first.
  const md = slashMarkdown("en");
  assert.match(md, /\| AI assistant \| `\/ki`.*\(When AI writing is on\)/);
  assert.match(md, /\| Task list \| `\/todo`, `\/aufgabe`, `\/task`, `\/checkbox` \|/);
});

// ---- Environment variables

test("variables come from tables first, then from the sentence that names them", () => {
  const rows = envRows(
    [
      {
        slug: "a",
        title: "A",
        body: "## Teil eins\n\nSetze `X_ONE=1`, dann geht es. Noch ein Satz.\n\n| Variable | Standard | Bedeutung |\n| --- | --- | --- |\n| `X_TWO` / `X_TWO_FILE` | *leer* | Ein Wert, z. B. `a.b`. Mehr dazu [unten](#teil-eins). |\n",
      },
    ],
    (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    { ...REFERENCE, env: ["X_ONE", "X_TWO", "X_TWO_FILE"] },
  );
  assert.deepEqual(
    rows.map((r) => [r.name, r.section, r.fallback, r.meaning]),
    [
      ["X_ONE", "teil-eins", undefined, "Setze `X_ONE=1`, dann geht es."],
      ["X_TWO", "teil-eins", "*leer*", "Ein Wert, z. B. `a.b`."],
      ["X_TWO_FILE", "teil-eins", "*leer*", "Ein Wert, z. B. `a.b`."],
    ],
  );
  assert.equal(firstSentence("Address, e.g. `https://x.y`. More."), "Address, e.g. `https://x.y`.");
});

// ---- Filter

test("the table filter ignores case, umlauts and the names of modifier keys", () => {
  assert.equal(normalizeFilter("Überschrift ⌘ ⌥"), "ueberschrift mod alt");
  assert.deepEqual(filterWords("  Strg  L "), ["mod", "l"]);
  assert.ok(rowMatches("⌘ L Zeile zur Aufgabe machen", filterWords("ctrl l aufgabe")));
  assert.ok(rowMatches("Cmd ⇧ 8 Aufzählung", filterWords("shift aufzaehlung")));
  assert.ok(!rowMatches("⌘ B Fett", filterWords("kursiv")));
  // One letter is a key, not part of a word.
  assert.ok(!rowMatches("⌘ K Schnellsuche", filterWords("strg l")));
  assert.ok(rowMatches("⌘ [ oder ⌥ ← Zurück", filterWords("[")));
  assert.ok(rowMatches("anything", []));
});
test("pages with a reference table or 'filter: true' get the filter, others do not", () => {
  for (const slug of ["slash-commands", "environment-variables", "keyboard-shortcuts", "workflow-nodes"]) assert.ok(loadDoc(slug, "de")!.filter, slug);
  assert.ok(!loadDoc("journal", "de")!.filter);
});

// ---- Reading time and new sections

test("reading time: words at 200 a minute, rounded, at least one minute", () => {
  const words = (n: number) => `<p>${Array.from({ length: n }, () => "Wort").join(" ")}</p>`;
  assert.equal(WORDS_PER_MINUTE, 200);
  assert.equal(readingMinutes(words(30)), 1);
  assert.equal(readingMinutes(words(1000)), 5);
  assert.equal(readingMinutes(words(1100) + "<pre><code>a = 1</code></pre>"), 6);
  // Symbols and tags are not words.
  assert.equal(readingMinutes(`<table><tr><td>–</td><td>·</td></tr></table>${words(400)}`), 2);
});
test("'new' marks in the front matter: sections with a date, shown for 60 days", () => {
  assert.deepEqual(frontMatter("---\nkeywords: a\nnew: x 2026-11-12, y 2026-01-02\n---\n# T").fresh, [
    { id: "x", date: "2026-11-12" },
    { id: "y", date: "2026-01-02" },
  ]);
  assert.throws(() => frontMatter("---\nnew: x\n---\n# T"));
  const now = Date.parse("2026-11-20T12:00:00Z");
  assert.deepEqual(
    freshSections([{ id: "old", date: "2026-08-01" }, { id: "a", date: "2026-11-01" }, { id: "b", date: "2026-11-12" }, { id: "future", date: "2026-12-01" }], now).map((m) => m.id),
    ["b", "a"],
  );
});

// ---- Previous, next and related pages

test("previous and next follow the sidebar and stay within the area", () => {
  for (const area of docAreas("de")) {
    const order = area.groups.flatMap((g) => g.pages.map((p) => p.slug));
    assert.deepEqual(areaPages(order[0]), order);
    order.forEach((slug, i) => {
      const { prev, next } = neighbours(slug);
      assert.equal(prev, order[i - 1], `${slug}: previous`);
      assert.equal(next, order[i + 1], `${slug}: next`);
    });
    const first = loadDoc(order[0], "en")!;
    const last = loadDoc(order.at(-1)!, "en")!;
    assert.equal(first.prev, undefined, `${area.id}: nothing before the first page`);
    assert.equal(last.next, undefined, `${area.id}: nothing after the last page`);
  }
  const doc = loadDoc("formatting", "en")!;
  assert.deepEqual([doc.prev?.slug, doc.next?.slug], ["markdown-editor", "tasks-in-documents"]);
  assert.equal(doc.next?.title, "Tasks in documents");
});
test("related pages: at most four, existing, not the page or its neighbours, most related first", () => {
  for (const locale of LOCALES)
    for (const slug of docSlugs) {
      const related = relatedPages(slug, locale);
      const { prev, next } = neighbours(slug);
      assert.ok(related.length <= 4, slug);
      assert.equal(new Set(related).size, related.length);
      for (const other of related) {
        assert.ok(docSlugs.includes(other));
        assert.ok(other !== slug && other !== prev && other !== next, `${slug}: ${other}`);
      }
      assert.deepEqual(loadDoc(slug, locale)!.related.map((p) => p.slug), related);
    }
  // Same group and links between them: the configuration pages belong together.
  assert.deepEqual(relatedPages("environment-variables", "de").slice(0, 3), ["configuration", "configuration-storage", "configuration-integrations"]);
  // Almost every page finds some.
  assert.ok(docSlugs.filter((slug) => relatedPages(slug, "de").length >= 2).length >= docSlugs.length * 0.9);
});

test("a pipe already escaped in a page's table stays one cell on the reference page", () => {
  for (const locale of LOCALES) {
    const row = docMarkdown("environment-variables", locale).split("\n").find((l) => l.startsWith("| `LDAP_CONTACTS_FILTER` |"))!;
    assert.equal(row.split(/(?<!\\)\|/).length - 2, 4, `${locale}: ${row}`);
  }
});
