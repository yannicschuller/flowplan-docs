// Screenshots from the app's UI gallery (#914): {{screenshot:…}}
// (lib/screenshots.ts) with content/screenshots.json. The images and the
// mapping themselves are checked in flowplan (docs/), where they live.
import { test } from "node:test";
import assert from "node:assert/strict";
import { fillScreenshots, SCREENSHOTS, screenshotId, screenshotSrc } from "../lib/screenshots";

const { shots } = SCREENSHOTS;

test("{{screenshot:…}} writes the image in the page's language; unknown names fail, missing images write nothing", () => {
  const shot = shots.find((s) => !s.pending)!;
  const out = fillScreenshots(`a\n\n{{screenshot:${screenshotId(shot)}}}\n\nb`, "de");
  assert.equal(out, `a\n\n![${shot.alt.de}](${screenshotSrc(shot, "light")} "${shot.caption.de}")\n\nb`);
  assert.throws(() => fillScreenshots("{{screenshot:no-such-scene}}", "en"), /Unknown screenshot/);
  // Only a paragraph of its own counts.
  assert.equal(fillScreenshots("see {{screenshot:x}} here", "en"), "see {{screenshot:x}} here");
});
