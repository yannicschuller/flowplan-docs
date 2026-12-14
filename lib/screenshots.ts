// Screenshots of the app from its UI gallery (#914). content/screenshots.json
// maps a page and section to a gallery scene, a variant (desktop or phone),
// an optional crop and the alt text and caption in both languages;
// flowplan's docs tooling fetches the scenes and writes the images, which
// scripts/fetch-content.mjs brings here as public/screenshots/<scene>-<variant>-{light,dark}.webp.
//
// In Markdown, a paragraph of its own: {{screenshot:tasks-desktop}}. It
// becomes ![alt](/screenshots/tasks-desktop-light.webp "caption") in the
// page's language, which lib/docs.ts renders as a figure whose <picture>
// follows the colour scheme. While an entry's images are not there yet (a
// scene new in the gallery, marked "pending"), it writes nothing; an
// unknown name is an error, like {{facts.…}}.
import { existsSync } from "node:fs";
import { join } from "node:path";
import data from "../content/screenshots.json" with { type: "json" };
import type { Locale } from "./i18n";

export type Crop = { x: number; y: number; width: number; height: number };
export type Screenshot = {
  page: string;
  // The section's anchor in each language; empty for the top of the page.
  section: Record<Locale, string>;
  scene: string;
  variant: "desktop" | "phone";
  crop?: Crop;
  width?: number;
  pending?: boolean;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
};
export const SCREENSHOTS = data as { maxWidth: number; maxBytes: number; shots: Screenshot[] };

export const screenshotId = (shot: Screenshot) => `${shot.scene}-${shot.variant}`;
export const screenshotSrc = (shot: Screenshot, theme: "light" | "dark") => `/screenshots/${screenshotId(shot)}-${theme}.webp`;
export const DIRECTIVE = /^\{\{\s*screenshot:([a-z0-9-]+)\s*\}\}$/gm;

// Alt text and caption go inside Markdown's [] and "": no brackets or
// straight double quotes in them (the test checks).
export function fillScreenshots(text: string, locale: Locale) {
  return text.replace(DIRECTIVE, (match, id: string) => {
    const shot = SCREENSHOTS.shots.find((s) => screenshotId(s) === id);
    if (!shot) throw new Error(`Unknown screenshot in ${match}`);
    const src = screenshotSrc(shot, "light");
    if (!existsSync(join(process.cwd(), "public", src))) return "";
    return `![${shot.alt[locale]}](${src} "${shot.caption[locale]}")`;
  });
}
