// Documentation under /docs: Markdown files in content/docs, rendered on the
// server. The order and grouping of the pages lives here; each file starts
// with "# Title" and a one-line summary as its first paragraph.
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { Marked, type Tokens } from "marked";
import { releases } from "./changelog";
import { FACTS, fillFacts } from "./facts";
import { PAGE_LOCALES, type Locale, type PageLocale } from "./i18n";
import { docsIssueUrl } from "./issue-url";
import { synonymKeywords } from "./search";
import type { AnchorMap } from "./anchors";
import { appUrl, DISCORD_URL, GITHUB_URL, marketplaceUrl, MARKETPLACE_DEFAULT, STATUS_DEFAULT, statusUrl, TRANSLATE_URL, websiteUrl } from "./links";
import { outboundTarget } from "./track";
import { envRows, fillReference, hasReference, REFERENCE, type EnvRow } from "./reference";
import { fillScreenshots } from "./screenshots";
import { calloutHtml, contentBlocks, type BlockState } from "./markdown-blocks";
import { sinceText, stripSince, stripSinceHtml } from "./release";

export type DocGroup = { title: string; intro: string; area: AreaId; pages: { slug: string; title: string }[] };
export type AreaId = "use" | "extend" | "run";
export type DocArea = { id: AreaId; title: string; short: string; intro: string; groups: DocGroup[] };

// The languages of Flowplan's interface, in both languages of the docs; the
// llms.txt blurb and the overview are written from this list.
export const INTERFACE_LANGUAGES: Record<Locale, string[]> = {
  de: ["Deutsch", "Englisch", "Französisch", "Spanisch", "Polnisch", "europäisches Portugiesisch", "vereinfachtes Chinesisch", "Russisch", "traditionelles Chinesisch", "Hindi"],
  en: ["German", "English", "French", "Spanish", "Polish", "European Portuguese", "Simplified Chinese", "Russian", "Traditional Chinese", "Hindi"],
};
// "Deutsch, Englisch, … und Russisch" / "German, English, … and Russian".
export const languageList = (locale: Locale) => {
  const names = INTERFACE_LANGUAGES[locale];
  return `${names.slice(0, -1).join(", ")} ${locale === "de" ? "und" : "and"} ${names[names.length - 1]}`;
};

type Pair = [de: string, en: string];
// Three areas – using Flowplan, extending it, running it – with groups of
// pages, each with one line on the overview. A page's title is the "# Title"
// of its Markdown file. English pages live in content/docs/en with the same
// file name; a missing one falls back to German.
const areas: { id: AreaId; title: Pair; short: Pair; intro: Pair; groups: { title: Pair; intro: Pair; pages: string[] }[] }[] = [
  {
    id: "use",
    title: ["Benutzen", "Using Flowplan"],
    short: ["Benutzen", "Using"],
    intro: ["Schreiben, planen, zeichnen und gemeinsam arbeiten – im Browser und in den Apps.", "Write, plan, draw and work together – in the browser and in the apps."],
    groups: [
      {
        title: ["Einstieg", "Getting started"],
        intro: ["Konto, gehostetes Flowplan, Einführung, Startseite und Einstellungen, Seitenbaum, Mitglieder und Rechte.", "Account, hosted Flowplan, introduction, home page and settings, page tree, members and permissions."],
        pages: ["first-steps", "hosted", "home-widgets", "settings", "pages-and-spaces", "library", "workspaces-and-permissions", "encrypted-spaces"],
      },
      {
        title: ["Umzug, Import und Export", "Moving, import and export"],
        intro: ["Von Notion, AFFiNE, Anytype, Obsidian, Evernote, Confluence, Google Docs und BookStack umziehen, importieren, exportieren, drucken.", "Move from Notion, AFFiNE, Anytype, Obsidian, Evernote, Confluence, Google Docs and BookStack, import, export, print."],
        pages: ["migrate", "migrate-glossary", "migrate-affine", "migrate-office", "migrate-notes", "import-export-versions", "export", "print-and-pdf"],
      },
      {
        title: ["Ordnen und anpassen", "Organising and customising"],
        intro: ["Unterbereiche, Tags und Aliasse, Archiv und Inhaltspflege, Tabs und geteilte Ansicht, das Aussehen des Arbeitsbereichs, die Auswahl der Funktionen und die Sprache der Oberfläche.", "Sub-spaces, tags and aliases, archive and content upkeep, tabs and split view, the workspace's look, choosing features and the interface language."],
        pages: ["subspaces", "page-tags", "archive-and-upkeep", "tabs-and-split-view", "workspace-appearance", "feature-assistant", "languages"],
      },
      {
        title: ["Dokumente", "Documents"],
        intro: ["Der Editor: Blöcke, Markdown, Formatierung, Aufgaben und Links.", "The editor: blocks, Markdown, formatting, tasks and links."],
        pages: ["documents", "blocks", "markdown-editor", "formatting", "tasks-in-documents", "links-and-mentions", "vocabulary"],
      },
      {
        title: ["Dateien und Medien", "Files and media"],
        intro: ["Dateien in Ordnern ablegen, Bilder und Dateien in Seiten einfügen, sie ansehen und in der Mediathek wiederfinden.", "Keep files in folders, add pictures and files to pages, view them and find them again in the media library."],
        pages: ["folders", "media-and-files", "file-previews", "office-editing", "office-server", "network-drive", "media-library"],
      },
      {
        title: ["Formeln, Zitate und Präsentieren", "Formulas, citations and presenting"],
        intro: ["Formeln, Diagramme und Code, wissenschaftliches Schreiben, Lesen und Präsentieren.", "Formulas, diagrams and code, academic writing, reading and presenting."],
        pages: ["math-and-code", "academic-writing", "reading-and-presenting"],
      },
      {
        title: ["Whiteboards und Dashboards", "Whiteboards and dashboards"],
        intro: ["Zeichnen, Diagramme, gemeinsam am Board, Racks und Dashboards.", "Drawing, diagrams, working together on a board, racks and dashboards."],
        pages: ["whiteboards", "whiteboard-diagrams", "whiteboard-collaboration", "whiteboard-racks", "dashboards"],
      },
      {
        title: ["Notizbücher und Journal", "Notebooks and journal"],
        intro: ["Handschrift mit Stift und der Tag im Rückblick.", "Handwriting with a pen and the day in review."],
        pages: ["notebooks", "notebook-tools", "journal", "journal-review"],
      },
      {
        title: ["Datenbanken", "Databases"],
        intro: ["Tabellen, Eigenschaften, Ansichten mit Kalender und Timeline, Formeln, Datenbanken auf dem Handy und die Kalender deiner Geräte.", "Tables, properties, views with the calendar and timeline, formulas, databases on phones and your devices' calendars."],
        pages: ["databases", "database-properties", "views", "databases-on-phones", "timeline", "properties-and-formulas", "device-calendars"],
      },
      {
        title: ["Meetings, Formulare, Kontakte und CRM", "Meetings, forms, contacts and CRM"],
        intro: ["Meetings planen, Räume buchen, Einträge über Formulare sammeln, Kontakte pflegen und Flowplan als CRM nutzen.", "Schedule meetings, book rooms, collect records through forms, keep contacts and use Flowplan as a CRM."],
        pages: ["scheduled-meetings", "appointments", "team-appointments", "appointment-integrations", "rooms", "forms", "contacts", "crm"],
      },
      {
        title: ["Lernkarten", "Flashcards"],
        intro: ["Stapel aus Datenbanken lernen, importieren, erinnert werden – auch unterwegs und offline – und FSRS an dein Gedächtnis anpassen.", "Study decks from databases, import them, get reminded – also on the go and offline – and fit FSRS to your memory."],
        pages: ["flashcards", "flashcards-custom-study", "flashcards-card-types", "flashcards-occlusion", "flashcards-import", "flashcards-app", "flashcards-optimize"],
      },
      {
        title: ["Projekte und Automatisierung", "Projects and automation"],
        intro: ["Tickets, Sprints, Git, Workflows und Vorlagen.", "Tickets, sprints, Git, workflows and templates."],
        pages: ["projects-and-tickets", "git-and-issues", "workflows", "templates", "marketplace"],
      },
      {
        title: ["Zusammenarbeit und Suche", "Collaboration and search"],
        intro: ["Gemeinsam arbeiten, teilen, im Web veröffentlichen, finden, Abfragen in Dokumenten und benachrichtigt werden.", "Work together, share, publish on the web, find things, queries in documents and get notified."],
        pages: ["collaboration", "sharing", "publishing", "search-and-notifications", "query-block", "notifications"],
      },
      {
        title: ["Chat, Anrufe und Mail", "Chat, calls and mail"],
        intro: ["Kanäle und Direktnachrichten, Anrufe mit Video und Bildschirm, Effekte und Datenschutz im Anruf, Untertitel, Umfragen, Freigaben, dein Postfach im Mail-Client und was der Server davon sieht.", "Channels and direct messages, calls with video and screen, effects and privacy in a call, captions, polls, sharing, your mailbox in the mail client and what the server sees of it."],
        pages: ["chat", "calls", "call-effects-and-privacy", "call-features", "mail-client", "mail-privacy"],
      },
      {
        title: ["Apps und Geräte", "Apps and devices"],
        intro: ["Offline, Desktop-App, Apps für iPhone, iPad und Android, Links in der App öffnen.", "Offline, desktop app, apps for iPhone, iPad and Android, opening links in the app."],
        pages: ["offline-and-apps", "what-works-offline", "desktop-app", "mobile-apps", "open-in-app"],
      },
      {
        title: ["Widgets, Erfassen und Uhr", "Widgets, capture and watch"],
        intro: ["Widgets auf dem Home-Bildschirm, schnelles Erfassen am Handy und am Computer, die Apple Watch.", "Home screen widgets, quick capture on the phone and the computer, the Apple Watch."],
        pages: ["mobile-widgets", "mobile-capture", "desktop-capture", "watches"],
      },
      {
        title: ["Nachschlagen", "Reference"],
        intro: ["Alle Tastenkürzel, Befehle im Blockmenü und Workflow-Knoten, zum Filtern.", "Every keyboard shortcut, block menu command and workflow node, to filter."],
        pages: ["keyboard-shortcuts", "slash-commands", "workflow-nodes"],
      },
      {
        title: ["KI", "AI"],
        intro: ["Optionale KI – lokal oder mit eigenem Schlüssel: schreiben, fragen, Besprechungen.", "Optional AI – local or with your own key: writing, asking, meetings."],
        pages: ["ai", "ai-quotas", "ai-writing", "ask-ai", "ai-actions", "flashcards-ai", "meetings"],
      },
    ],
  },
  {
    id: "extend",
    title: ["Erweitern", "Extending"],
    short: ["Erweitern", "Extending"],
    intro: ["Flowplan mit anderen Diensten verbinden und um eigene Blöcke erweitern.", "Connect Flowplan to other services and add your own blocks."],
    groups: [
      {
        title: ["API und Integrationen", "API and integrations"],
        intro: ["API, Webhooks, SDKs, E-Mail-Eingang, Chat und Browser-Erweiterung.", "API, webhooks, SDKs, inbound e-mail, chat and the browser extension."],
        pages: ["api-and-webhooks", "openapi", "inbound-email", "chat-notifications", "browser-extension"],
      },
      {
        title: ["Eigene Blöcke", "Your own blocks"],
        intro: ["Flowlets und Block-Erweiterungen: einsetzen, im Editor bauen, Standbilder und Entwicklung.", "Flowlets and block extensions: using them, building them in the editor, still pictures and development."],
        pages: ["flowlets", "flowlet-editor", "flowlet-still-pictures", "flowlet-development", "plugins"],
      },
      {
        title: ["KI-Assistenten", "AI assistants"],
        intro: ["Deinen KI-Assistenten über MCP anbinden, die Doku in deiner KI und Frag Flo.", "Connect your AI assistant over MCP, these docs in your AI, and Ask Flo."],
        pages: ["mcp", "mcp-tools", "mcp-blocks", "docs-in-your-ai", "flo"],
      },
    ],
  },
  {
    id: "run",
    title: ["Betreiben", "Running Flowplan"],
    short: ["Betreiben", "Running"],
    intro: ["Flowplan auf dem eigenen Server: installieren, anmelden, konfigurieren, sichern, überwachen, skalieren.", "Flowplan on your own server: install, sign-in, configure, back up, monitor, scale."],
    groups: [
      {
        title: ["Installieren und umziehen", "Installing and moving"],
        intro: ["Docker, Updates, ein Klick, Reverse Proxy und der Umzug auf einen neuen Server.", "Docker, updates, one click, reverse proxies and moving to a new server."],
        pages: ["installation", "updates", "kubernetes", "one-click-deploy", "coolify-and-proxy", "app-network", "move-instance", "move-instance-tool"],
      },
      {
        title: ["Administration und Benutzer", "Administration and users"],
        intro: ["Die Administration der Instanz, der Startinhalt neuer Konten, Benutzer, neue Konten und ihre Grenzen, Displays im Büro.", "Administering the instance, the starter content of new accounts, users, new accounts and their limits, displays in the office."],
        pages: ["administration", "content-reports", "starter-content", "user-management", "new-accounts", "account-limits", "displays"],
      },
      {
        title: ["Anmeldung", "Sign-in"],
        intro: ["Passwort, Passkeys, Notfallzugriff, angemeldet bleiben, SSO, SCIM und LDAP.", "Password, passkeys, emergency access, staying signed in, SSO, SCIM and LDAP."],
        pages: ["sign-in", "emergency-access", "sessions", "sso-oidc", "scim-and-ldap"],
      },
      {
        title: ["Konfiguration", "Configuration"],
        intro: ["Alle Umgebungsvariablen, nach Thema.", "Every environment variable, by topic."],
        pages: ["configuration", "instance-features", "configuration-storage", "configuration-integrations", "configuration-ai-push", "environment-variables"],
      },
      {
        title: ["Speicher und Betrieb", "Storage and operations"],
        intro: ["S3, Sicherungen, Wiederherstellen, Verschlüsselung, Überwachung und Fehlersuche.", "S3, backups, restoring, encryption, monitoring and troubleshooting."],
        pages: ["storage-and-backups", "restore", "storage-encryption", "markdown-git-export", "operations", "monitoring", "troubleshooting", "security-monitoring"],
      },
      {
        title: ["Skalieren", "Scaling"],
        intro: [
          "PostgreSQL statt SQLite, der Wechsel zwischen beiden, mehrere Instanzen, die passende Größe und der Medienserver für große Anrufe.",
          "PostgreSQL instead of SQLite, switching between them, several instances, the right size and the media server for large calls.",
        ],
        pages: ["postgresql", "database-migration", "cluster", "high-availability", "sizing", "media-server"],
      },
    ],
  },
];
const pick = (locale: Locale, [de, en]: [string, string]) => (locale === "en" ? en : de);
export const docSlugs = areas.flatMap((a) => a.groups.flatMap((g) => g.pages));
export function docAreas(locale: Locale = "de"): DocArea[] {
  return areas.map((a) => ({
    id: a.id,
    title: pick(locale, a.title),
    short: pick(locale, a.short),
    intro: pick(locale, a.intro),
    groups: a.groups.map((g) => ({
      title: pick(locale, g.title),
      intro: pick(locale, g.intro),
      area: a.id,
      pages: g.pages.map((slug) => ({ slug, title: docTitle(slug, locale) })),
    })),
  }));
}
export function docGroups(locale: Locale = "de"): DocGroup[] {
  return docAreas(locale).flatMap((a) => a.groups);
}
// The area a page belongs to.
export const docArea = (slug: string): AreaId | undefined => areas.find((a) => a.groups.some((g) => g.pages.includes(slug)))?.id;
// The pages of a page's area in sidebar order: "Previous" and "Next" stay
// within it, so the last page of "Using" does not lead on to "Extending".
export function areaPages(slug: string) {
  const area = areas.find((a) => a.groups.some((g) => g.pages.includes(slug)));
  return area ? area.groups.flatMap((g) => g.pages) : [];
}
export function neighbours(slug: string) {
  const pages = areaPages(slug);
  const i = pages.indexOf(slug);
  return { prev: i > 0 ? pages[i - 1] : undefined, next: i >= 0 ? pages[i + 1] : undefined };
}

export type TocEntry = { id: string; text: string; depth: number };
export type Doc = {
  slug: string;
  title: string;
  summary: string;
  leadHtml: string;
  group: string;
  html: string;
  toc: TocEntry[];
  // False on an English address whose page exists only in German yet.
  translated: boolean;
  // The Markdown file, relative to the repository (content/docs/en/….md).
  source: string;
  // Date of the last commit that touched the file (content/last-modified.json,
  // written before the build); undefined without it.
  modified?: string;
  prev?: { slug: string; title: string };
  next?: { slug: string; title: string };
  // Up to four pages on the same subject (relatedPages).
  related: { slug: string; title: string }[];
  // Minutes to read the lead and the article (readingMinutes).
  minutes: number;
  // Sections marked new in the front matter, newest first, while recent.
  fresh: { id: string; date: string }[];
  // The page's tables get a filter field (front matter "filter: true",
  // and every page with a {{reference:…}} table).
  filter: boolean;
};
// Where a page's Markdown can be edited: the content lives in flowplan's
// docs/ (content/docs/x.md here is docs/content/docs/x.md there).
export const editUrl = (source: string) => `https://github.com/yannicschuller/flowplan/edit/main/docs/${source}`;
// "War das hilfreich? Nein": the "Documentation" issue form of the flowplan
// repository (lib/issue-url.ts) with the page filled in.
export const feedbackUrl = (page: { title: string; url: string }, locale: Locale) =>
  docsIssueUrl({
    title: locale === "de" ? `Doku: „${page.title}“ hat nicht geholfen` : `Docs: “${page.title}” didn't help`,
    page: page.url,
  });

// A version marker ({since=…}, rendered or not) is not part of the id.
const SINCE_IN_ID = /\{since=[^}]*\}/g;
export function headingId(text: string) {
  return stripSinceHtml(text)
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(SINCE_IN_ID, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
// Text of rendered HTML; &amp; last, so "&amp;lt;" stays the text "&lt;".
export const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const newTab: Record<Locale, string> = { de: "öffnet in neuem Tab", en: "opens in a new tab" };
const fullSize: Record<Locale, string> = { de: "in voller Größe öffnen", en: "open in full size" };
// flowplan.org and its subdomains (the website, the app, these docs).
export function ownSite(href: string) {
  try {
    return /(^|\.)flowplan\.org$/.test(new URL(href).hostname);
  } catch {
    return false;
  }
}

// Width and height of a WebP or PNG in public/ (screenshots), so the page
// keeps its place for an image while it loads; undefined if unreadable.
const imageSizes = new Map<string, { width: number; height: number } | undefined>();
export function imageSize(src: string) {
  if (imageSizes.has(src)) return imageSizes.get(src);
  let size: { width: number; height: number } | undefined;
  try {
    if (!/^\/[\w/.-]+$/.test(src) || src.includes("..")) throw new Error("not a local image");
    const b = readFileSync(join(process.cwd(), "public", src));
    if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const kind = b.toString("ascii", 12, 16);
      if (kind === "VP8X") size = { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      else if (kind === "VP8 ") size = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      else if (kind === "VP8L") {
        const bits = b.readUInt32LE(21);
        size = { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) };
      }
    } else if (b.readUInt32BE(0) === 0x89504e47) size = { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  } catch {
    size = undefined;
  }
  imageSizes.set(src, size);
  return size;
}

// "/screenshots/x-light.webp" → "/screenshots/x-dark.webp" if that exists.
export function darkVariant(src: string) {
  if (!/^\/[\w/.-]+-light\.(webp|avif|png)$/.test(src) || src.includes("..")) return undefined;
  const dark = src.replace(/-light\.(\w+)$/, "-dark.$1");
  return existsSync(join(process.cwd(), "public", dark)) ? dark : undefined;
}

function render(markdown: string, locale: Locale) {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const marked = new Marked({ gfm: true });
  // Callouts, steps, tabs and keys (lib/markdown-blocks.ts).
  const state: BlockState = { depth: 1, tabs: 0 };
  let images = 0;
  marked.use(contentBlocks(state, locale));
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        // The version badge ({since=…}) shows after the text, but is not
        // part of the id or of the table of contents.
        const text = stripSinceHtml(inner);
        let id = headingId(text) || (locale === "en" ? "section" : "abschnitt");
        for (let n = 2; used.has(id); n++) id = `${headingId(text)}-${n}`;
        used.add(id);
        state.depth = depth;
        if (depth === 2 || depth === 3) toc.push({ id, text: plain(text), depth });
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-hidden="true" tabindex="-1">#</a>${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        // Links to other sites open in a new tab and say so for screen
        // readers; Flowplan's own sites open like internal links.
        const external = /^https?:\/\//.test(href) && !ownSite(href);
        // Links to the app, the website, GitHub or Discord count as
        // "outbound" in the statistics (lib/track.ts).
        const target = outboundTarget(href, { app: appUrl(), website: websiteUrl(), marketplace: marketplaceUrl() ?? MARKETPLACE_DEFAULT, translate: TRANSLATE_URL, status: statusUrl() ?? STATUS_DEFAULT });
        return `<a href="${escape(href)}"${title ? ` title="${escape(title)}"` : ""}${
          external ? ' target="_blank" rel="noreferrer"' : ""
        }${target ? ` data-umami-event="outbound" data-umami-event-target="${target}"` : ""}>${inner}${external ? `<span class="sr-only"> (${newTab[locale]})</span>` : ""}</a>`;
      },
      code({ text, lang }: Tokens.Code) {
        const language = (lang || "").split(/\s/)[0];
        // Scrollable regions take keyboard focus, so long lines can be
        // scrolled without a mouse (WCAG 2.1.1, axe scrollable-region-focusable).
        return `<div class="code" data-lang="${escape(language)}"><pre tabindex="0"><code>${escape(text)}</code></pre></div>\n`;
      },
      // Screenshots: ![what it shows](/screenshots/name.webp "caption"). A
      // paragraph of just an image becomes a figure with the caption below.
      // A "-light" image with a "-dark" sibling in public/ follows the
      // colour scheme; an image before the first section heading (the top
      // of the page) loads at once, the others when they come near.
      image({ href, text }: Tokens.Image) {
        const size = imageSize(href);
        const top = images++ === 0 && state.depth < 2;
        const img = `<img src="${escape(href)}" alt="${escape(text)}"${size ? ` width="${size.width}" height="${size.height}"` : ""}${
          top ? ' fetchpriority="high"' : ' loading="lazy"'
        } decoding="async">`;
        const dark = darkVariant(href);
        return dark ? `<picture><source media="(prefers-color-scheme: dark)" srcset="${escape(dark)}">${img}</picture>` : img;
      },
      paragraph({ tokens }: Tokens.Paragraph) {
        const only = tokens.filter((t) => !(t.type === "text" && !t.raw.trim()));
        if (only.length === 1 && only[0].type === "image") {
          const image = only[0] as Tokens.Image;
          const caption = image.title ? `<figcaption>${escape(image.title)}</figcaption>` : "";
          return `<figure class="shot">${this.parser.parseInline([image])}${caption}</figure>\n`;
        }
        // [![…](/screenshots/x.webp "caption")](/screenshots/x.webp): a large
        // diagram that opens in full size on click or tap.
        const link = only.length === 1 && only[0].type === "link" ? (only[0] as Tokens.Link) : undefined;
        const inner = link?.tokens.filter((t) => !(t.type === "text" && !t.raw.trim()));
        if (link && inner?.length === 1 && inner[0].type === "image" && link.href.startsWith("/screenshots/")) {
          const image = inner[0] as Tokens.Image;
          const caption = image.title ? `<figcaption>${escape(image.title)}</figcaption>` : "";
          return `<figure class="shot"><a class="zoom" href="${escape(link.href)}">${this.parser.parseInline([image])}<span class="sr-only"> (${fullSize[locale]})</span></a>${caption}</figure>\n`;
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      blockquote({ tokens }: Tokens.Blockquote) {
        return calloutHtml(this.parser.parse(tokens), locale);
      },
      table(token: Tokens.Table) {
        // Alignment as an attribute the stylesheet reads: the CSP allows no
        // style attributes (lib/csp.ts).
        const align = (a: string | null) => (a ? ` data-align="${a}"` : "");
        const head = token.header
          .map((cell) => `<th${align(cell.align)}>${this.parser.parseInline(cell.tokens)}</th>`)
          .join("");
        const rows = token.rows
          .map(
            (row) =>
              `<tr>${row
                .map((cell) => `<td${align(cell.align)}>${this.parser.parseInline(cell.tokens)}</td>`)
                .join("")}</tr>`,
          )
          .join("");
        return `<div class="table" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });
  const html = marked.parse(markdown, { async: false }) as string;
  return { html, toc };
}

// Markdown to the HTML of a page body, with its table of contents (tests).
export const renderMarkdown = (markdown: string, locale: Locale = "de") => render(markdown, locale);

const directory = () => join(process.cwd(), "content", "docs");
const fileOf = (slug: string, locale: Locale) => {
  const english = join(directory(), "en", `${slug}.md`);
  return locale === "en" && existsSync(english) ? english : join(directory(), `${slug}.md`);
};

// The Markdown file of a page (English falls back to German).
export const docSource = (slug: string, locale: Locale) => fileOf(slug, locale);
// The same, relative to the repository: content/docs/en/first-steps.md.
const sourceOf = (slug: string, locale: Locale) => relative(process.cwd(), fileOf(slug, locale)).split("\\").join("/");
// Date of the last commit that touched a page's file, if known.
export const docModified = (slug: string, locale: Locale) => lastModified(sourceOf(slug, locale));

// Last commit dates per file in flowplan's history, written by
// scripts/fetch-content.mjs from a full checkout (FLOWPLAN_DIR):
// { "content/docs/first-steps.md": "2026-10-16T21:33:33+00:00" }.
// Without them (the tarball from GitHub, a shallow clone) no dates are shown.
let modifiedDates: Record<string, string> | undefined;
export function lastModified(source: string): string | undefined {
  if (!modifiedDates) {
    try {
      modifiedDates = JSON.parse(readFileSync(join(process.cwd(), "content", "last-modified.json"), "utf8"));
    } catch {
      modifiedDates = {};
    }
  }
  return modifiedDates![source];
}

// Front matter at the top of a page, then the Markdown:
//
//   ---
//   keywords: Kanban, Board        search keywords
//   new: import-pruefen 2026-11-12 sections added then ("Neu" for 60 days)
//   filter: true                   a filter field for the page's tables
//   ---
export type FrontMatter = { keywords: string[]; fresh: { id: string; date: string }[]; filter: boolean; body: string };
export function frontMatter(text: string): FrontMatter {
  const m = text.match(/^---\n([\s\S]*?)\n---\n+/);
  if (!m) return { keywords: [], fresh: [], filter: false, body: text };
  const field = (name: string) => m[1].match(new RegExp(`^${name}:\\s*(.*)$`, "m"))?.[1]?.trim() ?? "";
  const list = (name: string) =>
    field(name)
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);
  const fresh = list("new").map((entry) => {
    const [id, date = ""] = entry.split(/\s+/);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`front matter "new: ${entry}": write "section-id YYYY-MM-DD"`);
    return { id, date };
  });
  return { keywords: list("keywords"), fresh, filter: field("filter") === "true", body: text.slice(m[0].length) };
}
// How long a section counts as new.
export const NEW_DAYS = 60;
export const freshSections = (marks: { id: string; date: string }[], now = Date.now()) =>
  marks
    .filter((m) => {
      const age = now - Date.parse(`${m.date}T00:00:00Z`);
      return age >= 0 && age < NEW_DAYS * 86_400_000;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

// Reading time: words of the lead and the article at 200 words a minute
// (code included – it is read too), at least one minute.
export const WORDS_PER_MINUTE = 200;
export function readingMinutes(html: string) {
  const words = blockText(html).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
const raw = (slug: string, locale: Locale) => frontMatter(readFileSync(fileOf(slug, locale), "utf8"));
// A page's Markdown without front matter, with the counts (lib/facts.ts),
// the reference tables (lib/reference.ts) and the gallery screenshots
// (lib/screenshots.ts) filled in.
const pageMarkdown = (slug: string, locale: Locale) =>
  fillScreenshots(fillReference(fillFacts(raw(slug, locale).body, locale), locale, () => docEnvRows(locale)), locale);
// … and with the version markers in words: "(new in 0.9.6, in the :beta
// image)" or "(since 0.9.6)" (lib/release.ts). This is what tools read.
export const docMarkdown = (slug: string, locale: Locale) => sinceText(pageMarkdown(slug, locale), locale);
// Every environment variable the pages describe (the reference page itself
// left out), for {{reference:env}}.
const envCache = new Map<Locale, EnvRow[]>();
export function docEnvRows(locale: Locale) {
  let rows = envCache.get(locale);
  if (!rows) {
    const pages = docSlugs
      .filter((slug) => !hasReference(raw(slug, locale).body))
      .map((slug) => ({ slug, title: docTitle(slug, locale), body: fillFacts(raw(slug, locale).body, locale).replace(/^(#{2,6} .*)$/gm, (h) => stripSince(h)) }));
    rows = envRows(pages, headingId);
    envCache.set(locale, rows);
  }
  return rows;
}
// Pages on the same subject, for "Related pages" under a page: points for
// each shared keyword (3), the same group (2) and a link between the two
// pages (2 each way); the page itself and its previous and next page are
// left out. Ties keep the sidebar order; at most `max`, none without points.
const linksOf = (slug: string, locale: Locale) =>
  new Set([...raw(slug, locale).body.matchAll(/\]\(\/([a-z0-9-]+)(?:#[^)]*)?\)/g)].map((m) => m[1]));
export function relatedPages(slug: string, locale: Locale, max = 4): string[] {
  const own = new Set(docKeywords(slug, locale).map((k) => k.toLowerCase()));
  const group = areas.flatMap((a) => a.groups).find((g) => g.pages.includes(slug));
  const out = linksOf(slug, locale);
  const { prev, next } = neighbours(slug);
  return docSlugs
    .filter((other) => other !== slug && other !== prev && other !== next)
    .map((other, order) => {
      const shared = docKeywords(other, locale).filter((k) => own.has(k.toLowerCase())).length;
      const score = shared * 3 + (group?.pages.includes(other) ? 2 : 0) + (out.has(other) ? 2 : 0) + (linksOf(other, locale).has(slug) ? 2 : 0);
      return { other, score, order };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, max)
    .map((x) => x.other);
}
// The keywords of a page's front matter.
export const docKeywords = (slug: string, locale: Locale) => raw(slug, locale).keywords;
// A page's title, its "# Title" line.
const titles = new Map<string, string>();
export function docTitle(slug: string, locale: Locale) {
  const k = `${locale}:${slug}`;
  let title = titles.get(k);
  if (title === undefined) {
    title = raw(slug, locale).body.match(/^# (.+)$/m)?.[1]?.trim() || slug;
    titles.set(k, title);
  }
  return title;
}

function read(slug: string, locale: Locale) {
  const text = pageMarkdown(slug, locale);
  const title = text.match(/^# (.+)$/m)?.[1]?.trim() || slug;
  const rest = text.replace(/^[\s\S]*?^# .+\n+/m, "");
  // The first paragraph is the lead, the rest the article.
  const cut = rest.search(/\n\s*\n/);
  const lead = (cut < 0 ? rest : rest.slice(0, cut)).replace(/\s+/g, " ").trim();
  return { title, lead, body: cut < 0 ? "" : rest.slice(cut), source: sourceOf(slug, locale) };
}

// The pages do not change while the server runs (they are part of the
// image), so a rendered page is kept: the start page names ~150 pages with
// their summaries and rendered every one of them on each request – seconds
// on a small server (status.flowplan.org reported the docs as slow). In
// development the files change, so nothing is kept there.
// Which sections count as new depends on the day, so it is worked out on
// every call from the marks kept with the page.
const rendered = new Map<string, { doc: Doc; marks: { id: string; date: string }[] } | null>();
const keepRendered = process.env.NODE_ENV === "production";
export function loadDoc(slug: string, locale: Locale = "de"): Doc | null {
  const key = `${locale}:${slug}`;
  let entry = keepRendered ? rendered.get(key) : undefined;
  if (entry === undefined) {
    entry = renderDoc(slug, locale);
    if (keepRendered) rendered.set(key, entry);
  }
  return entry && { ...entry.doc, fresh: freshSections(entry.marks) };
}
function renderDoc(slug: string, locale: Locale): { doc: Doc; marks: { id: string; date: string }[] } | null {
  if (!docSlugs.includes(slug)) return null;
  const { title, lead, body, source } = read(slug, locale);
  const { html, toc } = render(body, locale);
  const leadHtml = new Marked({ gfm: true }).parseInline(lead, { async: false }) as string;
  const all = docGroups(locale);
  const { prev, next } = neighbours(slug);
  const page = (s: string) => ({ slug: s, title: docTitle(s, locale) });
  const front = raw(slug, locale);
  const doc: Doc = {
    slug,
    title,
    summary: plain(leadHtml),
    leadHtml,
    group: all.find((g) => g.pages.some((p) => p.slug === slug))?.title || "",
    html,
    toc,
    translated: locale === "de" || source.startsWith("content/docs/en/"),
    source,
    modified: lastModified(source),
    prev: prev ? page(prev) : undefined,
    next: next ? page(next) : undefined,
    related: relatedPages(slug, locale).map(page),
    minutes: readingMinutes(`<p>${leadHtml}</p>${html}`),
    fresh: [],
    filter: front.filter || hasReference(front.body),
  };
  return { doc, marks: front.fresh.filter((m) => toc.some((e) => e.id === m.id)) };
}

// ---- Single pages in a further language (#367, PAGE_LOCALES) ----
// content/docs/fr/first-steps.md is /fr/first-steps. Its place in the
// navigation, its neighbours and related pages are those of the English
// page; callouts and the like would be labelled in English, so these pages
// are plain Markdown (tests/page-locales.test.ts).
const translationFile = (slug: string, lang: PageLocale) => join(directory(), lang, `${slug}.md`);
export const hasTranslation = (slug: string, lang: PageLocale) => docSlugs.includes(slug) && existsSync(translationFile(slug, lang));
// The languages a page is translated into beyond German and English.
export const pageTranslations = (slug: string) => PAGE_LOCALES.filter((lang) => hasTranslation(slug, lang));
export function translationSource(slug: string, lang: PageLocale) {
  return relative(process.cwd(), translationFile(slug, lang)).split("\\").join("/");
}
// The page's Markdown in that language, version markers in English words.
export const translationMarkdown = (slug: string, lang: PageLocale) =>
  hasTranslation(slug, lang) ? sinceText(frontMatter(readFileSync(translationFile(slug, lang), "utf8")).body, "en") : null;
export function loadTranslation(slug: string, lang: PageLocale): Doc | null {
  if (!hasTranslation(slug, lang)) return null;
  const english = loadDoc(slug, "en")!;
  const text = frontMatter(readFileSync(translationFile(slug, lang), "utf8")).body;
  const title = text.match(/^# (.+)$/m)?.[1]?.trim() || english.title;
  const rest = text.replace(/^[\s\S]*?^# .+\n+/m, "");
  const cut = rest.search(/\n\s*\n/);
  const lead = (cut < 0 ? rest : rest.slice(0, cut)).replace(/\s+/g, " ").trim();
  const { html, toc } = render(cut < 0 ? "" : rest.slice(cut), "en");
  const leadHtml = new Marked({ gfm: true }).parseInline(lead, { async: false }) as string;
  const source = translationSource(slug, lang);
  const all = `<p>${leadHtml}</p>${html}`;
  // Chinese has no spaces between words: about 300 characters a minute.
  const minutes = lang === "zh" ? Math.max(1, Math.round((blockText(all).match(/[\p{Script=Han}]/gu)?.length ?? 0) / 300)) : readingMinutes(all);
  return { ...english, title, summary: plain(leadHtml), leadHtml, html, toc, translated: true, source, modified: lastModified(source), minutes, fresh: [], filter: false };
}

// Plain text of a rendered part; block ends become spaces so table cells
// and list items do not run together.
const blockText = (html: string) =>
  plain(stripSinceHtml(html).replace(/<\/(p|li|td|th|tr|h\d|div|pre|aside|blockquote)>/g, " $&"))
    .replace(/\s+/g, " ")
    .trim();

// The page with every release (app/(docs)/whats-new): its address and title.
// Not "What's new": that is the website's page, linked next to it.
export const WHATS_NEW = { slug: "whats-new", title: ["Alle Versionen", "All releases"] as [string, string] };
export const whatsNewTitle = (locale: Locale) => pick(locale, WHATS_NEW.title);

// Search index: every page with its sections and their plain text, so the
// search box also finds words that only appear in the body. "tags" are the
// keywords of the page's front matter ("Kanban" on Views, "Notion" on the
// move); "keywords" holds the synonyms of terms in the text (lib/search.ts),
// so "login" finds a section about the Anmeldung and "S3" one about
// Speicher. A level-3 section names its level-2 section as "parent", for the
// breadcrumb "Page › Section › Subsection".
// "path": the page the section is on, when it is not the page's own address.
export type DocSearchSection = { id: string; path?: string; text: string; parent?: string; body: string; keywords: string };
export type DocSearchPage = { slug: string; title: string; group: string; summary: string; text: string; tags: string[]; keywords: string; sections: DocSearchSection[] };
export function docSearchIndex(locale: Locale = "de"): DocSearchPage[] {
  const pages: DocSearchPage[] = docSlugs.map((slug) => {
    const doc = loadDoc(slug, locale)!;
    const parts = doc.html.split(/(?=<h[23] id=")/);
    const intro = parts[0].startsWith("<h") ? "" : parts.shift()!;
    const text = blockText(intro);
    const tags = docKeywords(slug, locale);
    let parent: string | undefined;
    return {
      slug,
      title: doc.title,
      group: doc.group,
      summary: doc.summary,
      text,
      tags,
      keywords: synonymKeywords(`${doc.title} ${doc.summary} ${tags.join(" ")} ${text}`),
      sections: parts.map((part) => {
        const id = part.match(/^<h[23] id="([^"]+)"/)![1];
        const heading = plain(stripSinceHtml(part.slice(0, part.indexOf("</h"))).replace(/<a class="anchor"[^>]*>#<\/a>/, "")).trim();
        const body = blockText(part.slice(part.indexOf("</h") + 5));
        const level3 = part.startsWith("<h3");
        if (!level3) parent = heading;
        return { id, text: heading, ...(level3 && parent ? { parent } : {}), body, keywords: synonymKeywords(`${heading} ${body}`) };
      }),
    };
  });
  // Releases are searchable too ("v0.5", "passkeys" in a release note).
  const title = whatsNewTitle(locale);
  const summary =
    locale === "en" ? "The changes in every release of Flowplan, newest first." : "Die Änderungen jeder Flowplan-Version, die neueste zuerst.";
  pages.push({
    slug: WHATS_NEW.slug,
    title,
    group: title,
    summary,
    text: "",
    tags: locale === "en" ? ["changelog", "release notes", "what's new"] : ["Changelog", "Versionshinweise", "Was ist neu", "Neuigkeiten"],
    keywords: synonymKeywords(`${title} ${summary}`),
    sections: releases().map((r) => {
      const body = r.entries.map((e) => e.text).join(" ");
      return { id: r.id, path: `${WHATS_NEW.slug}/${r.date.slice(0, 7)}`, text: `${r.version} – ${r.date}`, body, keywords: synonymKeywords(body) };
    }),
  });
  return pages;
}
export type DocSearchEntry = DocSearchPage;

// A short fingerprint of all Markdown files: the browser fetches the search
// index as /api/search-index/<locale>?v=<version>, so the address changes
// whenever the content does and the response can be cached for a long time.
let indexVersion: string | undefined;
export function searchIndexVersion() {
  if (!indexVersion) {
    const hash = createHash("sha1");
    for (const slug of docSlugs) for (const locale of ["de", "en"] as const) hash.update(readFileSync(fileOf(slug, locale)));
    hash.update(JSON.stringify(FACTS));
    hash.update(JSON.stringify(REFERENCE));
    hash.update(JSON.stringify(releases()));
    indexVersion = hash.digest("hex").slice(0, 12);
  }
  return indexVersion;
}

// llms.txt (https://llmstxt.org): what Flowplan is and where each page's
// Markdown lives; llms-full.txt has all pages in one file.
export function llmsIndex(base: string, locale: Locale) {
  const de = locale === "de";
  const lines = [
    de ? "# Flowplan-Dokumentation" : "# Flowplan documentation",
    "",
    de
      ? `> Flowplan ist ein Open-Source-Arbeitsbereich (AGPL-3.0) für Dokumente, Datenbanken (Tabelle, Board, Kalender, Zeitleiste, Galerie, Liste, Feed, Diagramm, Formular, Lernen mit Karteikarten), Whiteboards, ein tägliches Journal sowie Chat, Anrufe und Meetings im Team. Gehostet in Deutschland auf app.flowplan.org oder selbst gehostet als ein Docker-Container (Next.js, SQLite; optional PostgreSQL und mehrere Instanzen). Oberfläche auf ${languageList("de")}. KI ist optional und standardmäßig aus – auch komplett lokal mit Ollama.`
      : `> Flowplan is an open-source workspace (AGPL-3.0) for documents, databases (table, board, calendar, timeline, gallery, list, feed, chart, form, studying flashcards), whiteboards, a daily journal, and chat, calls and meetings for teams. Hosted in Germany at app.flowplan.org or self-hosted as one Docker container (Next.js, SQLite; optionally PostgreSQL and several instances). Interface in ${languageList("en")}. AI is optional and off by default – also completely local with Ollama.`,
    "",
    de
      ? "Jede Seite gibt es als Markdown unter der verlinkten Adresse; die englische Fassung unter /en/…md."
      : "Every page is available as Markdown at the linked address; the German version is under /de/…md.",
    "",
    de
      ? `Zum Durchsuchen aus einem KI-Assistenten: der MCP-Server ${base}/mcp (Streamable HTTP, öffentlich, ohne Anmeldung) mit den Werkzeugen search_docs, get_page und list_pages.`
      : `To search the docs from an AI assistant: the MCP server ${base}/mcp (Streamable HTTP, public, no sign-in) with the tools search_docs, get_page and list_pages.`,
    "",
  ];
  for (const group of docAreas(locale).flatMap((a) => a.groups.map((g) => ({ ...g, title: `${a.title}: ${g.title}` })))) {
    lines.push(`## ${group.title}`, "");
    for (const page of group.pages) {
      const doc = loadDoc(page.slug, locale)!;
      lines.push(`- [${doc.title}](${base}/${locale}/${page.slug}.md): ${doc.summary}`);
    }
    lines.push("");
  }
  lines.push(
    "## Optional",
    "",
    `- [${de ? "Alle Seiten in einer Datei" : "All pages in one file"}](${base}${de ? "/de" : ""}/llms-full.txt)`,
    `- [${de ? "MCP-Server der Doku" : "MCP server of the docs"}](${base}/mcp): search_docs, get_page, list_pages`,
    `- [${de ? "Quellcode auf GitHub" : "Source code on GitHub"}](${GITHUB_URL})`,
    `- [${de ? "Community auf Discord" : "Community on Discord"}](${DISCORD_URL})`,
    `- [Website](${websiteUrl()})`,
    ...(marketplaceUrl() ? [`- [Flowplan Marketplace](${marketplaceUrl()}): ${de ? "Vorlagen aus der Community" : "templates from the community"}`] : []),
    `- [${de ? "Beim Übersetzen helfen" : "Help translate"}](${TRANSLATE_URL}): ${de ? "Flowplans Texte im Browser übersetzen, mit GitHub-Anmeldung" : "translate Flowplan's texts in the browser, with a GitHub sign-in"}`,
    "",
  );
  return lines.join("\n");
}
export function llmsFull(base: string, locale: Locale) {
  return docSlugs
    .map((slug) => {
      const text = docMarkdown(slug, locale).trim();
      return `<!-- ${base}/${locale}/${slug} -->\n\n${text}`;
    })
    .join("\n\n---\n\n");
}

// keywords.json: every page's front-matter keywords, {slug: [keywords]} in
// the sidebar order – for tools that search the docs themselves (Flo,
// flowplan-ask). The Markdown and llms.txt stay without them.
export function keywordsIndex(locale: Locale): Record<string, string[]> {
  return Object.fromEntries(docSlugs.map((slug) => [slug, docKeywords(slug, locale)]));
}

// Old anchors of a page that lead elsewhere now (lib/anchors.ts).
let anchorMap: AnchorMap | undefined;
export function docAnchors(slug: string) {
  if (!anchorMap) {
    try {
      anchorMap = JSON.parse(readFileSync(join(process.cwd(), "content", "anchor-map.json"), "utf8")) as AnchorMap;
    } catch {
      anchorMap = {};
    }
  }
  return anchorMap[slug];
}
