import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { docsShareImage, firstScreenshot, firstSentence } from "../lib/docs-share-image";
import { drawable, renderShareImage, titleSize } from "../lib/share-image";
import { shareImagePath, socialMetadata } from "../lib/seo";
import { docSlugs, loadDoc } from "../lib/docs";

test("only what the fonts can draw reaches the image, so nothing is asked of Google Fonts", async () => {
  assert.equal(drawable("  Umzug  von Notion 🚀 "), "Umzug von Notion");
  assert.equal(drawable("„Größe“ – Übersicht €"), "„Größe“ – Übersicht €");
  assert.equal(drawable("Базы данных"), null);
  assert.equal(drawable("数据库"), null);
  assert.equal(drawable("🚀"), null);
  const real = globalThis.fetch;
  const asked: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    asked.push(String(url));
    throw new Error("no network");
  }) as typeof fetch;
  try {
    for (const title of ["Ärger mit „Zitaten“ – Žluťoučký kůň • € …", "数据库 Базы", "👩‍💻🇩🇪 Titel ✓"]) await renderShareImage({ title, text: title, meta: title });
  } finally {
    globalThis.fetch = real;
  }
  assert.deepEqual(asked.filter((url) => /^https?:/.test(url)), []);
});

test("a long word fits the column", () => {
  assert.equal(titleSize("Flowlets"), 100);
  assert.ok(titleSize("Eigenschaftenverwaltung") * 0.6 * 23 <= 500);
});

test("every page names its own image, in its language", async () => {
  assert.equal(shareImagePath("", "de"), "/share-image/de/index.png?v=1");
  const meta = socialMetadata({ title: "Databases", description: "x", path: "/databases", locale: "en" });
  assert.deepEqual((meta.twitter as { images: string[] }).images, ["/share-image/en/databases.png?v=1"]);
  const image = await docsShareImage("en", "databases")!;
  const { width, height, format } = await sharp(image).metadata();
  assert.deepEqual([width, height, format], [1200, 630, "png"]);
  assert.equal(docsShareImage("de", "no-such-page"), null);
});

test("title and group of every page can be drawn", () => {
  for (const locale of ["de", "en"] as const)
    for (const slug of docSlugs) {
      const doc = loadDoc(slug, locale)!;
      assert.ok(drawable(doc.title), `${locale}/${slug}: ${doc.title}`);
      assert.ok(drawable(doc.group), `${locale}/${slug}: ${doc.group}`);
    }
});

test("the lead's first sentence and the page's first screenshot", () => {
  assert.equal(firstSentence("Flowlets sind eigene Blöcke. Du lädst sie hoch."), "Flowlets sind eigene Blöcke.");
  assert.equal(firstSentence("Flowlets sind eigene Blöcke, deren Code Flowplan ausliefert: eine Liste, eine Tafel. Mehr."), "Flowlets sind eigene Blöcke, deren Code Flowplan ausliefert.");
  assert.equal(firstScreenshot('<p><img alt="a" src="/screenshots/journal.webp" width="1"></p>'), "/screenshots/journal.webp");
});
