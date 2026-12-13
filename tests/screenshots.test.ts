// Screenshots from the app's UI gallery (#914): content/screenshots.json,
// scripts/screenshots.mjs, {{screenshot:…}} (lib/screenshots.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { docSlugs, docSource, imageSize, loadDoc } from "../lib/docs";
import { LOCALES } from "../lib/i18n";
import { DIRECTIVE, fillScreenshots, SCREENSHOTS, screenshotId, screenshotSrc } from "../lib/screenshots";

const file = (src: string) => join(process.cwd(), "public", src);
const { shots, maxWidth, maxBytes } = SCREENSHOTS;

test("every mapping entry is complete and unique, with alt text and caption in both languages", () => {
  assert.ok(shots.length >= 10);
  assert.equal(new Set(shots.map(screenshotId)).size, shots.length, "one entry per scene and variant");
  for (const shot of shots) {
    const id = screenshotId(shot);
    assert.ok(docSlugs.includes(shot.page), `${id}: page ${shot.page}`);
    assert.match(shot.scene, /^[a-z0-9-]+$/);
    assert.ok(shot.variant === "desktop" || shot.variant === "phone", `${id}: variant`);
    if (shot.crop) for (const k of ["x", "y", "width", "height"] as const) assert.ok(Number.isInteger(shot.crop[k]) && shot.crop[k] >= 0, `${id}: crop.${k}`);
    for (const locale of LOCALES) {
      assert.ok(shot.alt[locale]?.length >= 40, `${id}: alt text (${locale})`);
      assert.ok(shot.caption[locale]?.length >= 10, `${id}: caption (${locale})`);
      // They go inside Markdown's [] and "".
      assert.doesNotMatch(shot.alt[locale] + shot.caption[locale], /[[\]"]/, `${id}: no brackets or straight quotes (${locale})`);
    }
    assert.notEqual(shot.alt.de, shot.alt.en, `${id}: alt text translated`);
  }
});

test("every entry has its light and dark image, WebP, at most 1360 px wide and under the size limit", () => {
  let total = 0;
  for (const shot of shots) {
    const id = screenshotId(shot);
    const light = screenshotSrc(shot, "light");
    const dark = screenshotSrc(shot, "dark");
    // A scene new in the gallery waits for the nightly site: "pending"
    // until the script has written both images.
    if (shot.pending) {
      assert.equal(existsSync(file(light)), existsSync(file(dark)), `${id}: both images or none`);
      if (!existsSync(file(light))) continue;
    }
    for (const src of [light, dark]) {
      assert.ok(existsSync(file(src)), `${src} exists (run npm run screenshots)`);
      const b = readFileSync(file(src));
      assert.equal(b.toString("ascii", 8, 12), "WEBP", `${src} is WebP`);
      const bytes = statSync(file(src)).size;
      assert.ok(bytes <= maxBytes, `${src}: ${Math.round(bytes / 1024)} KB, at most ${maxBytes / 1024} KB`);
      const size = imageSize(src)!;
      assert.ok(size && size.width <= (shot.width ?? maxWidth), `${src}: ${size?.width} px wide`);
      total += bytes;
    }
    assert.deepEqual(imageSize(light), imageSize(dark), `${id}: light and dark have the same size`);
  }
  assert.ok(total < 4 * 1024 * 1024, `${Math.round(total / 1024)} KB in all`);
});

test("every entry is shown on its page, in its section, in both languages, and each directive has an entry", () => {
  const ids = new Set(shots.map(screenshotId));
  for (const locale of LOCALES)
    for (const slug of docSlugs) {
      const source = readFileSync(docSource(slug, locale), "utf8");
      for (const [, id] of source.matchAll(DIRECTIVE)) {
        assert.ok(ids.has(id), `${locale}/${slug}: {{screenshot:${id}}} is in content/screenshots.json`);
        assert.equal(shots.find((s) => screenshotId(s) === id)!.page, slug, `${locale}/${slug}: ${id} belongs on this page`);
      }
    }
  for (const shot of shots) {
    const id = screenshotId(shot);
    const src = screenshotSrc(shot, "light");
    for (const locale of LOCALES) {
      const source = readFileSync(docSource(shot.page, locale), "utf8");
      assert.equal([...source.matchAll(DIRECTIVE)].filter((m) => m[1] === id).length, 1, `${locale}/${shot.page}: {{screenshot:${id}}} once`);
      if (!existsSync(file(src))) continue;
      const html = loadDoc(shot.page, locale)!.html;
      const at = html.indexOf(`<img src="${src}"`);
      assert.ok(at > 0, `${locale}/${shot.page}: ${id} renders`);
      // The section it sits in: the last h2 before it (none: the top of the page).
      const section = [...html.slice(0, at).matchAll(/<h2 id="([^"]+)"/g)].pop()?.[1] ?? "";
      assert.equal(section, shot.section[locale], `${locale}/${shot.page}: ${id} in its section`);
      // A figure with the caption, following the colour scheme, with its size, in the page's language.
      const figure = html.slice(html.lastIndexOf("<figure", at), html.indexOf("</figure>", at));
      assert.match(figure, new RegExp(`<source media="\\(prefers-color-scheme: dark\\)" srcset="${screenshotSrc(shot, "dark")}">`));
      assert.match(figure, /width="\d+" height="\d+" (loading="lazy"|fetchpriority="high")/);
      assert.ok(figure.includes(`<figcaption>${shot.caption[locale].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</figcaption>`), `${locale}/${shot.page}: ${id} caption`);
    }
  }
});

test("{{screenshot:…}} writes the image in the page's language; unknown names fail, missing images write nothing", () => {
  const shot = shots.find((s) => !s.pending)!;
  const out = fillScreenshots(`a\n\n{{screenshot:${screenshotId(shot)}}}\n\nb`, "de");
  assert.equal(out, `a\n\n![${shot.alt.de}](${screenshotSrc(shot, "light")} "${shot.caption.de}")\n\nb`);
  assert.throws(() => fillScreenshots("{{screenshot:no-such-scene}}", "en"), /Unknown screenshot/);
  // Only a paragraph of its own counts.
  assert.equal(fillScreenshots("see {{screenshot:x}} here", "en"), "see {{screenshot:x}} here");
});
