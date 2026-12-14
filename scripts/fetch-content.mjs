// Fetches the documentation's content from the app's repository
// (github.com/yannicschuller/flowplan, folder docs/) into the places this
// site reads it from:
//
//   docs/content/**  →  content/**   the pages (content/docs, content/docs/en,
//                                    content/docs/fr, content/docs/zh) and the
//                                    content data (anchor-map.json,
//                                    reference.json, screenshots.json)
//   docs/public/**   →  public/**    screenshots (public/screenshots) and any
//                                    other image the pages show
//
// The content lives in flowplan, next to the code it describes; this
// repository is only the website. Every fetched path is in .gitignore.
//
//   npm run content                               flowplan's main from GitHub
//   FLOWPLAN_REF=v0.14.0 npm run content          a branch, tag or commit
//   FLOWPLAN_DIR=../flowplan npm run content      a local checkout (its working
//                                                 tree, uncommitted edits too)
//
// From GitHub it reads the tarball of the ref (codeload.github.com, a public
// repository: no token needed; GITHUB_TOKEN, when set, is sent to avoid rate
// limits) and keeps only docs/content and docs/public. With FLOWPLAN_DIR it
// copies $FLOWPLAN_DIR/docs/content and $FLOWPLAN_DIR/docs/public; when that
// checkout is a git repository with its full history, it also writes
// content/last-modified.json (each page's last commit date in flowplan).
//
// content/.source.json records where the content came from (ref and commit)
// and which files were written; the next run removes those that are gone
// upstream. Paths the site itself owns (fonts, icons, scripts, the files
// scripts/app-files.mjs writes) are never written.
//
// npm run dev and npm run build fetch first. npm test and npm run typecheck
// fetch only when nothing was fetched yet (--if-missing). FLOWPLAN_CONTENT=keep
// uses what is there (the Docker build in CI, which fetched before).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmdirSync, rmSync, writeFileSync, lstatSync } from "node:fs";
import { dirname, join } from "node:path";
import { Readable } from "node:stream";
import { pathToFileURL } from "node:url";
import { createGunzip } from "node:zlib";

export const REPOSITORY = "yannicschuller/flowplan";
export const TARBALL_BASE = `https://codeload.github.com/${REPOSITORY}/tar.gz/`;
export const SOURCE_FILE = "content/.source.json";
export const LAST_MODIFIED_FILE = "content/last-modified.json";
// The two folders of flowplan's docs/ that are content, and where they go.
export const ROOTS = ["content", "public"];

// Paths under content/ and public/ that belong to this repository.
const OWNED_FILES = new Set([
  SOURCE_FILE,
  LAST_MODIFIED_FILE,
  // scripts/app-files.mjs: from flowplan's root and its releases.
  "content/changelog.md",
  "content/facts.json",
  "content/release.json",
  "public/fonts.css",
  "public/flo-pow.js",
  "public/tabs.js",
  "public/flo.svg",
  "public/flo-otter.svg",
  "public/icon.svg",
]);
const OWNED_DIRS = ["public/fonts/", "public/icons/"];

// "content/docs/a.md" from docs/ → where it goes, or why it may not.
export function checkPath(path) {
  const parts = path.split("/");
  if (!ROOTS.includes(parts[0]) || parts.length < 2) return "outside docs/content and docs/public";
  if (parts.some((p) => !p || p === "." || p === ".." || p.includes("\\") || p.includes("\0"))) return "not a plain relative path";
  if (OWNED_FILES.has(path) || OWNED_DIRS.some((d) => path.startsWith(d))) return "owned by the website";
  return undefined;
}

// A ref as git and codeload accept it: a branch, tag or commit.
export function checkRef(ref) {
  if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{0,199}$/.test(ref) || ref.includes("..") || ref.endsWith(".lock") || ref.endsWith("/")) throw new Error(`not a git ref: ${JSON.stringify(ref)}`);
  return ref;
}

// ------------------------------------------------------------ the tarball

// The entries of a gzipped tar stream (GitHub's: ustar with pax headers).
// Calls want(path) for each regular file and keeps the data of those it
// accepts; returns them and the commit of the archive (the pax global
// header's "comment", which git archive sets to the commit id).
export async function readTarball(stream, want) {
  const files = new Map();
  let commit;
  let buffer = Buffer.alloc(0);
  let pending; // { size, keep: path | undefined, kind }
  let skip = 0;
  let longName;
  let paxPath;
  const pax = (data) => {
    const out = {};
    let at = 0;
    while (at < data.length) {
      const space = data.indexOf(0x20, at);
      if (space < 0) break;
      const length = Number(data.toString("utf8", at, space));
      if (!length) break;
      const record = data.toString("utf8", space + 1, at + length - 1);
      const eq = record.indexOf("=");
      if (eq > 0) out[record.slice(0, eq)] = record.slice(eq + 1);
      at += length;
    }
    return out;
  };
  const text = (block, start, length) => {
    const raw = block.subarray(start, start + length);
    const end = raw.indexOf(0);
    return raw.toString("utf8", 0, end < 0 ? length : end);
  };
  const octal = (block, start, length) => {
    // Base-256 for very large sizes (not in GitHub's archives, but valid).
    if (block[start] & 0x80) {
      let n = 0;
      for (let i = start + 1; i < start + length; i++) n = n * 256 + block[i];
      return n;
    }
    return parseInt(text(block, start, length).trim() || "0", 8);
  };
  const padded = (size) => Math.ceil(size / 512) * 512;

  for await (const chunk of stream) {
    let data = chunk;
    if (skip) {
      const n = Math.min(skip, data.length);
      skip -= n;
      data = data.subarray(n);
      if (!data.length) continue;
    }
    buffer = buffer.length ? Buffer.concat([buffer, data]) : Buffer.from(data);
    for (;;) {
      if (pending) {
        const total = padded(pending.size);
        if (!pending.keep && pending.kind === "file") {
          // Skip without keeping it in memory.
          const n = Math.min(total, buffer.length);
          buffer = buffer.subarray(n);
          if (n < total) {
            skip = total - n;
            pending = undefined;
            break;
          }
          pending = undefined;
          continue;
        }
        if (buffer.length < total) break;
        const body = buffer.subarray(0, pending.size);
        if (pending.kind === "file") files.set(pending.keep, Buffer.from(body));
        else if (pending.kind === "global") commit = pax(body).comment ?? commit;
        else if (pending.kind === "pax") paxPath = pax(body).path ?? paxPath;
        else if (pending.kind === "longname") longName = text(body, 0, body.length);
        buffer = buffer.subarray(total);
        pending = undefined;
        continue;
      }
      if (buffer.length < 512) break;
      const header = buffer.subarray(0, 512);
      buffer = buffer.subarray(512);
      if (header.every((b) => b === 0)) continue; // end-of-archive blocks
      const size = octal(header, 124, 12);
      const type = String.fromCharCode(header[156] || 0x30);
      const ustar = text(header, 257, 6) === "ustar";
      const prefix = ustar ? text(header, 345, 155) : "";
      let name = paxPath ?? longName ?? (prefix ? `${prefix}/${text(header, 0, 100)}` : text(header, 0, 100));
      if (type === "g") pending = { size, kind: "global" };
      else if (type === "x") pending = { size, kind: "pax" };
      else if (type === "L") pending = { size, kind: "longname" };
      else {
        paxPath = longName = undefined;
        const keep = type === "0" || type === "7" ? want(name) : undefined;
        pending = { size, kind: "file", keep };
      }
      if (size === 0) {
        if (pending.kind === "file" && pending.keep) files.set(pending.keep, Buffer.alloc(0));
        pending = undefined;
      }
    }
  }
  return { files, commit };
}

// A path of the archive ("flowplan-<sha>/docs/content/docs/a.md") → its
// place here ("content/docs/a.md"), or undefined for everything else.
export function archivePath(name) {
  const m = /^[^/]+\/docs\/((?:content|public)\/.+)$/.exec(name);
  return m && !m[1].endsWith("/") ? m[1] : undefined;
}

export async function fromGitHub({ ref = "main", token = process.env.GITHUB_TOKEN, fetch: get = fetch, base = process.env.FLOWPLAN_TARBALL_BASE || TARBALL_BASE } = {}) {
  const url = base + checkRef(ref);
  const ask = (auth) => {
    const headers = { "User-Agent": "flowplan-docs-build" };
    if (auth) headers.Authorization = `Bearer ${auth}`;
    return get(url, { headers, redirect: "follow", signal: AbortSignal.timeout(180000) });
  };
  let res = await ask(token);
  // A token that does not fit (codeload answers 404 to some): the
  // repository is public, ask without it.
  if (token && [401, 403, 404].includes(res.status)) res = await ask("");
  if (!res.ok || !res.body) throw new Error(`${url}: HTTP ${res.status}`);
  const refused = [];
  const { files, commit } = await readTarball(Readable.fromWeb(res.body).pipe(createGunzip()), (name) => {
    const path = archivePath(name);
    if (!path) return undefined;
    const problem = checkPath(path);
    if (problem) refused.push(`${path} (${problem})`);
    return problem ? undefined : path;
  });
  return { files, refused, source: { from: "github", repository: REPOSITORY, ref, sha: commit && /^[0-9a-f]{40}$/.test(commit) ? commit : null } };
}

// ------------------------------------------------------------ a checkout

const gitIn = (dir, ...args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 * 1024 * 1024 }).trim();

export function fromDirectory(dir) {
  const docs = join(dir, "docs");
  if (!existsSync(join(docs, "content"))) throw new Error(`${docs}/content does not exist (FLOWPLAN_DIR must be a checkout of flowplan with the docs in docs/)`);
  const files = new Map();
  const refused = [];
  const walk = (abs, rel) => {
    for (const entry of readdirSync(abs, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const path = `${rel}/${entry.name}`;
      if (entry.isDirectory()) walk(join(abs, entry.name), path);
      else if (entry.isFile()) {
        const problem = checkPath(path);
        if (problem) refused.push(`${path} (${problem})`);
        else files.set(path, readFileSync(join(abs, entry.name)));
      }
      // Symbolic links and the like are never followed.
    }
  };
  for (const root of ROOTS) if (existsSync(join(docs, root))) walk(join(docs, root), root);
  let sha = null,
    ref = null,
    dirty = null,
    history = false;
  try {
    sha = gitIn(dir, "rev-parse", "HEAD");
    ref = gitIn(dir, "rev-parse", "--abbrev-ref", "HEAD");
    dirty = gitIn(dir, "status", "--porcelain", "--", "docs/content", "docs/public") !== "";
    history = gitIn(dir, "rev-parse", "--is-shallow-repository") === "false";
  } catch {
    // Not a git checkout: copied all the same, without a commit.
  }
  return { files, refused, source: { from: "directory", repository: REPOSITORY, ref, sha, dirty }, history };
}

// Each page's last commit date in the checkout's history, keyed as the site
// looks them up (lib/docs.ts lastModified): { "content/docs/a.md": "…" }.
export function commitDates(dir, pages) {
  const wanted = new Set(pages);
  const dates = {};
  // One walk over the history: newest first, the first date a file shows up
  // with is its last change.
  const log = gitIn(dir, "log", "--format=%x00%cI", "--name-only", "--no-renames", "--", "docs/content/docs");
  let date;
  for (const line of log.split("\n")) {
    if (line.startsWith("\0")) date = line.slice(1);
    else if (line && date) {
      const path = line.replace(/^docs\//, "");
      if (wanted.has(path) && !(path in dates)) dates[path] = date;
    }
  }
  return Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
}

// ------------------------------------------------------------ writing

// Writes the files under root, removes those of the previous fetch that are
// gone and records the source. Returns what changed.
export function applyContent(root, { files, source }) {
  const pages = [...files.keys()].filter((p) => /^content\/docs\/.+\.md$/.test(p));
  if (pages.length === 0) throw new Error("no pages (docs/content/docs/*.md) in the source – refusing to empty the site");
  let previous = [];
  try {
    previous = JSON.parse(readFileSync(join(root, SOURCE_FILE), "utf8")).files ?? [];
  } catch {}
  const counts = { written: 0, unchanged: 0, removed: 0 };
  for (const path of previous) {
    if (files.has(path) || checkPath(path)) continue;
    rmSync(join(root, path), { force: true });
    counts.removed++;
    // Folders left empty go too (up to content/ or public/).
    for (let dir = dirname(path); dir.includes("/"); dir = dirname(dir)) {
      try {
        rmdirSync(join(root, dir));
      } catch {
        break;
      }
    }
  }
  for (const [path, data] of files) {
    const out = join(root, path);
    let same = false;
    try {
      same = !lstatSync(out).isSymbolicLink() && readFileSync(out).equals(data);
    } catch {}
    if (same) {
      counts.unchanged++;
      continue;
    }
    mkdirSync(dirname(out), { recursive: true });
    rmSync(out, { force: true });
    writeFileSync(out, data);
    counts.written++;
  }
  const record = { ...source, files: [...files.keys()].sort() };
  writeFileSync(join(root, SOURCE_FILE), JSON.stringify(record, null, 2) + "\n");
  return { ...counts, pages: pages.length, total: files.size };
}

// ------------------------------------------------------------ main

async function main() {
  const root = process.cwd();
  const has = existsSync(join(root, SOURCE_FILE));
  const describe = () => {
    try {
      const s = JSON.parse(readFileSync(join(root, SOURCE_FILE), "utf8"));
      return `${s.from === "directory" ? "a local checkout" : "GitHub"}${s.ref ? ` ${s.ref}` : ""}${s.sha ? ` @ ${s.sha.slice(0, 12)}` : ""}${s.dirty ? " (with uncommitted changes)" : ""}`;
    } catch {
      return "?";
    }
  };
  if (process.env.FLOWPLAN_CONTENT === "keep") {
    if (!has) throw new Error(`FLOWPLAN_CONTENT=keep, but nothing was fetched (${SOURCE_FILE} is missing) – run npm run content first`);
    console.log(`content: keeping the content from ${describe()}`);
    return;
  }
  if (process.argv.includes("--if-missing") && has) {
    console.log(`content: using the content from ${describe()} (npm run content fetches again)`);
    return;
  }
  const dir = process.env.FLOWPLAN_DIR;
  let result;
  if (dir) {
    result = fromDirectory(dir);
  } else {
    const ref = process.env.FLOWPLAN_REF || "main";
    console.log(`content: fetching docs/ of ${REPOSITORY} at ${ref} from GitHub …`);
    result = await fromGitHub({ ref });
  }
  for (const r of result.refused) console.warn(`content: skipped ${r}`);
  const counts = applyContent(root, result);
  // Commit dates of the pages, when the source has its history.
  if (dir && result.history) {
    const dates = commitDates(dir, [...result.files.keys()].filter((p) => /^content\/docs\/.+\.md$/.test(p)));
    writeFileSync(join(root, LAST_MODIFIED_FILE), JSON.stringify(dates, null, 2) + "\n");
    console.log(`content: commit dates of ${Object.keys(dates).length} pages`);
  } else if (!existsSync(join(root, LAST_MODIFIED_FILE))) {
    // Without history the pages simply show no date.
    writeFileSync(join(root, LAST_MODIFIED_FILE), "{}\n");
  }
  console.log(`content: ${counts.pages} pages, ${counts.total} files from ${describe()} – ${counts.written} written, ${counts.unchanged} unchanged, ${counts.removed} removed`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  main().catch((error) => {
    console.error(`content: ${error.message}`);
    process.exit(1);
  });
