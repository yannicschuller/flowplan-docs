// scripts/fetch-content.mjs: the content comes from flowplan's docs/ – from
// GitHub's tarball of a ref or from a local checkout – and lands exactly
// where the site reads it, never on the site's own files.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { applyContent, archivePath, checkPath, checkRef, commitDates, fromDirectory, fromGitHub, SOURCE_FILE } from "../scripts/fetch-content.mjs";

const git = (cwd: string, ...args: string[]) =>
  execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.com", "-c", "commit.gpgsign=false", ...args], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

// A tiny flowplan: docs/content, docs/public and things that are not content.
function flowplan() {
  const dir = mkdtempSync(join(tmpdir(), "flowplan-"));
  const put = (path: string, text: string) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  };
  put("README.md", "not content");
  put("docs/architecture/x.md", "not content either");
  put("docs/content/docs/a.md", "# A\n");
  put("docs/content/docs/en/a.md", "# A (en)\n");
  put("docs/content/anchor-map.json", "{}\n");
  put("docs/public/screenshots/a-light.webp", "RIFF....WEBP");
  put("docs/public/fonts.css", "/* would replace the site's */");
  git(dir, "init", "-q");
  git(dir, "add", "-A");
  git(dir, "commit", "-qm", "one");
  return { dir, put };
}

test("paths: only docs/content and docs/public, never the site's own files", () => {
  assert.equal(checkPath("content/docs/a.md"), undefined);
  assert.equal(checkPath("public/screenshots/a.webp"), undefined);
  assert.equal(checkPath("public/images/b.png"), undefined);
  for (const bad of ["content/../package.json", "lib/docs.ts", "content", "public//x", "content/.source.json", "content/release.json", "public/fonts/inter.woff2", "public/icons/icon-192.png", "public/tabs.js"])
    assert.ok(checkPath(bad), bad);
  assert.equal(archivePath("yannicschuller-flowplan-abc1234/docs/content/docs/a.md"), "content/docs/a.md");
  assert.equal(archivePath("yannicschuller-flowplan-abc1234/docs/public/screenshots/a.webp"), "public/screenshots/a.webp");
  assert.equal(archivePath("yannicschuller-flowplan-abc1234/docs/specs/x.md"), undefined);
  assert.equal(archivePath("yannicschuller-flowplan-abc1234/README.md"), undefined);
  assert.equal(checkRef("main"), "main");
  assert.equal(checkRef("a61fed129afdf92274ad9fe64b84176d01f61dbe"), "a61fed129afdf92274ad9fe64b84176d01f61dbe");
  for (const bad of ["", "../x", "-x", "a b", "main;rm", "x.lock"]) assert.throws(() => checkRef(bad), bad);
});

test("a checkout: content and images are copied, the commit and its dates recorded, stale files removed", () => {
  const { dir, put } = flowplan();
  const site = mkdtempSync(join(tmpdir(), "site-"));
  try {
    const first = fromDirectory(dir);
    assert.deepEqual([...first.files.keys()].sort(), ["content/anchor-map.json", "content/docs/a.md", "content/docs/en/a.md", "public/screenshots/a-light.webp"]);
    assert.deepEqual(first.refused, ["public/fonts.css (owned by the website)"]);
    assert.match(first.source.sha!, /^[0-9a-f]{40}$/);
    assert.equal(first.source.dirty, false);
    assert.equal(first.history, true);
    assert.deepEqual(Object.keys(commitDates(dir, ["content/docs/a.md", "content/docs/en/a.md"])), ["content/docs/a.md", "content/docs/en/a.md"]);
    assert.deepEqual(applyContent(site, first), { written: 4, unchanged: 0, removed: 0, pages: 2, total: 4 });
    assert.equal(readFileSync(join(site, "content/docs/en/a.md"), "utf8"), "# A (en)\n");
    const record = JSON.parse(readFileSync(join(site, SOURCE_FILE), "utf8"));
    assert.equal(record.sha, first.source.sha);
    // A page gone upstream goes here too; an unchanged file is left alone.
    rmSync(join(dir, "docs/content/docs/en"), { recursive: true });
    put("docs/content/docs/b.md", "# B\n");
    const second = fromDirectory(dir);
    assert.equal(second.source.dirty, true);
    assert.deepEqual(applyContent(site, second), { written: 1, unchanged: 3, removed: 1, pages: 2, total: 4 });
    assert.ok(!existsSync(join(site, "content/docs/en")), "the empty folder goes too");
    // No pages at all: the site is not emptied.
    assert.throws(() => applyContent(site, { files: new Map([["content/x.json", Buffer.from("{}")]]), source: {} }), /no pages/);
    assert.ok(existsSync(join(site, "content/docs/b.md")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
    rmSync(site, { recursive: true, force: true });
  }
});

test("GitHub: the tarball of the ref, only docs/content and docs/public, with its commit", async () => {
  const { dir } = flowplan();
  try {
    const sha = git(dir, "rev-parse", "HEAD");
    // git archive writes the commit into the pax header, as GitHub does.
    const tarball = execFileSync("git", ["archive", "--format=tar.gz", `--prefix=yannicschuller-flowplan-${sha.slice(0, 7)}/`, "HEAD"], { cwd: dir });
    const seen: { url: string; auth?: string }[] = [];
    const fake: typeof fetch = async (url, init) => {
      const auth = (init?.headers as Record<string, string>).Authorization;
      seen.push({ url: String(url), auth });
      return auth === "Bearer stale" ? new Response("no", { status: 404 }) : new Response(tarball, { status: 200 });
    };
    const result = await fromGitHub({ ref: "v1.2.3", token: "stale", fetch: fake, base: "https://codeload.example/o/r/tar.gz/" });
    assert.deepEqual(seen, [
      { url: "https://codeload.example/o/r/tar.gz/v1.2.3", auth: "Bearer stale" },
      { url: "https://codeload.example/o/r/tar.gz/v1.2.3", auth: undefined },
    ]);
    assert.deepEqual([...result.files.keys()].sort(), ["content/anchor-map.json", "content/docs/a.md", "content/docs/en/a.md", "public/screenshots/a-light.webp"]);
    assert.equal(result.files.get("content/docs/a.md")!.toString(), "# A\n");
    assert.deepEqual(result.refused, ["public/fonts.css (owned by the website)"]);
    assert.deepEqual(result.source, { from: "github", repository: "yannicschuller/flowplan", ref: "v1.2.3", sha });
    await assert.rejects(fromGitHub({ ref: "main", token: "", fetch: async () => new Response("", { status: 404 }), base: "https://codeload.example/" }), /HTTP 404/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
