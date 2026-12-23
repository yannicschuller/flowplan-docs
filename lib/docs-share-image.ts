// The preview image of a docs page (lib/share-image.tsx): its title, the
// first sentence of its lead, its group and its first screenshot.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { loadDoc, WHATS_NEW, whatsNewTitle } from "./docs";
import { translate, type Locale } from "./i18n";
import { keptShareImage } from "./share-image";

const START_PICTURE = "/screenshots/document-light.webp";
// Up to the first full stop, or the colon before a list of examples.
export const firstSentence = (text: string) => (/^.{20,}?[.!?](?=\s|$)/.exec(text)?.[0] ?? text).replace(/^(.{30,}?):\s.*$/, "$1.");
export const firstScreenshot = (html: string) => /<img[^>]*\ssrc="(\/screenshots\/[a-z0-9-]+\.webp)"/.exec(html)?.[1];

const picture = (path: string | undefined) => (path ? readFile(join(process.cwd(), "public", path)).catch(() => null) : null);

// null: no such page.
export function docsShareImage(locale: Locale, page: string): Promise<Buffer> | null {
  const t = translate(locale);
  const key = `${locale}/${page}`;
  if (page === "index")
    return keptShareImage(key, async () => ({
      site: "Docs",
      title: t("Alles über Flowplan", "Everything about Flowplan"),
      text: t("Jede Funktion, der Umzug und das Selbst-Hosten.", "Every feature, moving over and self-hosting."),
      meta: "docs.flowplan.org",
      picture: await picture(START_PICTURE),
    }));
  if (page === WHATS_NEW.slug)
    return keptShareImage(key, () => ({ site: "Docs", title: whatsNewTitle(locale), text: t("Was sich in jeder Version geändert hat.", "What changed in every release."), meta: "docs.flowplan.org" }));
  const doc = loadDoc(page, locale);
  if (!doc) return null;
  return keptShareImage(key, async () => ({ site: "Docs", title: doc.title, text: firstSentence(doc.summary), meta: doc.group === doc.title ? "docs.flowplan.org" : doc.group, picture: await picture(firstScreenshot(doc.html)) }));
}
