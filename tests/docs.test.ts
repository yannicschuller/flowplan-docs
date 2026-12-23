import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
// The website around the content: pages render, navigation, search, links
// and routes. The content itself (its links, anchors, translations, images)
// is checked in flowplan, where it lives (docs/).
import { docGroups, docSearchIndex, docSlugs, languageList, llmsIndex, loadDoc, ownSite, plain } from "../lib/docs";
import { LOCALES, type Locale } from "../lib/i18n";

for (const locale of LOCALES)
  test(`every documentation page loads with title, lead and content (${locale})`, () => {
    assert.ok(docSlugs.length >= 20);
    assert.equal(new Set(docSlugs).size, docSlugs.length);
    for (const slug of docSlugs) {
      const doc = loadDoc(slug, locale)!;
      assert.ok(doc, slug);
      const listed = docGroups(locale).flatMap((g) => g.pages).find((p) => p.slug === slug)!;
      assert.equal(doc.title, listed.title, `${slug}: title matches the navigation`);
      assert.ok(doc.summary.length > 30, `${slug}: lead`);
      assert.ok(doc.html.length > 500, `${slug}: content`);
      // Alerts render as callouts; in code they may be shown as written.
      const prose = doc.html.replace(/<code>[\s\S]*?<\/code>|<pre[^>]*>[\s\S]*?<\/pre>/g, "");
      assert.ok(!prose.includes("[!NOTE]") && !prose.includes("[!WARNING]"), `${slug}: callouts render`);
    }
    assert.equal(loadDoc("../package", locale), null);
  });

test("the fonts and icons the layout uses exist in public/", () => {
  const css = readFileSync(join(process.cwd(), "public", "fonts.css"), "utf8");
  const files = [...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]);
  assert.ok(files.length >= 4);
  const layout = readFileSync(join(process.cwd(), "app", "layout.tsx"), "utf8");
  files.push(...[...layout.matchAll(/["'](\/[\w/.-]+\.(?:css|ico|png|svg|webp|woff2))["']/g)].map((m) => m[1]));
  assert.ok(files.includes("/icons/apple-touch-icon.png") && files.includes("/fonts.css"));
  for (const file of files) assert.ok(existsSync(join(process.cwd(), "public", file)), file);
});

test("the search index covers section text", () => {
  const index = docSearchIndex("de");
  const storage = index.find((p) => p.slug === "storage-and-backups")!;
  assert.ok(storage.sections.some((s) => s.text === "Garage" && s.body.includes("garage bucket create")));
  const config = index.find((p) => p.slug === "configuration-storage")!;
  assert.match(config.sections.find((s) => s.id === "s3-und-datenbanksicherung")!.body, /S3_BUCKET \S/);
  const english = docSearchIndex("en").find((p) => p.slug === "configuration")!;
  assert.equal(english.title, "Configuration");
});

test("the navigation has small groups with an intro each, and keeps every page", () => {
  for (const locale of LOCALES) {
    const groups = docGroups(locale);
    assert.ok(groups.length >= 5);
    for (const group of groups) {
      assert.ok(group.intro.length > 10, `${group.title}: intro`);
      assert.ok(group.pages.length >= 3 && group.pages.length <= 8, `${group.title}: ${group.pages.length} pages`);
    }
  }
  assert.equal(docGroups("en").find((g) => g.title === "Getting started")!.pages.map((p) => p.slug)[0], "first-steps");
  assert.ok(docGroups("en").find((g) => g.title === "Getting started")!.pages.some((p) => p.slug === "workspaces-and-permissions"));
});

test("links to other sites open in a new tab and say so; Flowplan's own sites do not", () => {
  assert.ok(ownSite("https://flowplan.org/download") && ownSite("https://app.flowplan.org/x") && !ownSite("https://github.com/x"));
  const de = loadDoc("mobile-apps", "de")!.html;
  // Own sites open in the same tab; links to them count as "outbound" (lib/track.ts).
  assert.match(de, /<a href="https:\/\/flowplan\.org\/download" data-umami-event="outbound" data-umami-event-target="website">flowplan\.org\/download<\/a>/);
  const config = (locale: Locale) => docSlugs.filter((slug) => slug.startsWith("configuration")).map((slug) => loadDoc(slug, locale)!.html).join("");
  assert.match(config("de"), /href="https:\/\/github\.com\/[^"]+" target="_blank" rel="noreferrer" data-umami-event="outbound" data-umami-event-target="github">[^<]*<span class="sr-only"> \(öffnet in neuem Tab\)<\/span><\/a>/);
  assert.match(config("en"), /<span class="sr-only"> \(opens in a new tab\)<\/span>/);
});

test("llms.txt names every interface language from one list", () => {
  assert.equal(languageList("de"), "Deutsch, Englisch, Französisch, Spanisch, Polnisch, europäisches Portugiesisch, vereinfachtes Chinesisch, Russisch, traditionelles Chinesisch und Hindi");
  assert.equal(languageList("en"), "German, English, French, Spanish, Polish, European Portuguese, Simplified Chinese, Russian, Traditional Chinese and Hindi");
  assert.match(llmsIndex("https://docs.example", "de"), /Oberfläche auf Deutsch, Englisch, Französisch, Spanisch, Polnisch, europäisches Portugiesisch, vereinfachtes Chinesisch, Russisch, traditionelles Chinesisch und Hindi\./);
  assert.match(llmsIndex("https://docs.example", "en"), /Interface in German, English, French, Spanish, Polish, European Portuguese, Simplified Chinese, Russian, Traditional Chinese and Hindi\./);
});

test("pages know their source file and whether they are translated", () => {
  const de = loadDoc("journal", "de")!,
    en = loadDoc("journal", "en")!;
  assert.equal(de.source, "content/docs/journal.md");
  assert.equal(en.source, "content/docs/en/journal.md");
  assert.ok(de.translated && en.translated);
});

test("self-hosting is documented for everyone, in both languages", () => {
  const selfHosting = docGroups("en").filter((g) => g.area === "run").flatMap((g) => g.pages.map((p) => p.slug));
  for (const slug of ["installation", "configuration", "storage-and-backups", "coolify-and-proxy", "operations", "sign-in", "administration"])
    assert.ok(selfHosting.includes(slug), slug);
  for (const locale of LOCALES)
    assert.match(loadDoc("installation", locale)!.html, /ghcr\.io\/yannicschuller\/flowplan/);
});

test("text of rendered HTML decodes each entity once", () => {
  assert.equal(plain("<code>&amp;lt;b&amp;gt;</code> &amp;amp; &lt;i&gt; &quot;q&quot;"), '&lt;b&gt; &amp; <i> "q"');
});

test("the search index route answers plain JSON, even to browsers that accept gzip", async () => {
  // Next drops a route handler's Content-Encoding header, so a body the
  // route gzipped itself reached the browser as unreadable JSON.
  const { GET } = await import("../app/api/search-index/[lang]/route");
  for (const lang of LOCALES) {
    const request = new Request(`https://docs.example/api/search-index/${lang}?v=1`, { headers: { "Accept-Encoding": "gzip, deflate, br, zstd" } });
    const response = await GET(request, { params: Promise.resolve({ lang }) });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-encoding"), null);
    const index = JSON.parse(await response.text());
    assert.equal(index.length, docSlugs.length + 1, lang);
  }
  const missing = await GET(new Request("https://docs.example/api/search-index/xx"), { params: Promise.resolve({ lang: "xx" }) });
  assert.equal(missing.status, 404);
});
