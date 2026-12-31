// What a browser has to show about the interface, next to the budgets of
// quality-check.mjs (which runs these on the same server): where a jump
// lands, what the arrow keys and Escape do, where the focus goes, what can
// be hit with a thumb and what is left in forced colours. Flo's service is
// answered here, nothing leaves the machine.
import assert from "node:assert/strict";

const DESKTOP = { viewport: { width: 1280, height: 640 } };
const TABLET = { viewport: { width: 820, height: 460 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };

const settle = (page) => page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
const open = async (page, url) => {
  await page.goto(url, { waitUntil: "load" });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
};
// Whether an element lies fully inside a scrolling box.
const inside = (element, box) =>
  element.evaluate((el, b) => {
    const a = el.getBoundingClientRect();
    const c = el.closest(b).getBoundingClientRect();
    return a.height > 0 && a.top >= c.top - 1 && a.bottom <= c.bottom + 1;
  }, box);

// The visible controls among `selector` that are smaller than 44 × 44 px for
// a finger. Asks the page what a tap beside their centre hits, so an enlarged
// area around a small button counts.
async function smallTargets(page, selector) {
  return page.locator(selector).evaluateAll((elements) => {
    const out = [];
    for (const el of elements) {
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      el.scrollIntoView({ block: "center", inline: "center" });
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2,
        y = r.top + r.height / 2;
      const hit = (dx, dy) => {
        const at = document.elementFromPoint(x + dx, y + dy);
        return !!at && el.contains(at);
      };
      if (!hit(0, 0)) continue; // Covered or clipped: not a target here.
      // The width as a whole: the area may reach further on one side than on
      // the other, where a neighbour begins.
      const wide = [-1, 1].reduce((sum, side) => {
        let d = 0;
        while (d < 44 && hit(side * (d + 1), 0)) d++;
        return sum + d;
      }, 1);
      if (wide < 43 || !hit(0, -21) || !hit(0, 21)) out.push(`${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") || el.textContent).trim().slice(0, 30)}" ${Math.round(r.width)}×${Math.round(r.height)}`);
    }
    return out;
  });
}

// Flo's service: `answer()` gives the status and body of the next answer.
async function flo(page, answer) {
  const json = (status, body) => ({ status, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" }, body: JSON.stringify(body) });
  await page.route(/\/api\/(status|ask|feedback)$/, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (route.request().method() === "OPTIONS") return route.fulfill(json(200, {}));
    if (pathname === "/api/status") return route.fulfill(json(200, { docs: true }));
    if (pathname === "/api/feedback") return route.fulfill(json(200, { ok: true }));
    return route.fulfill(json(...(await answer())));
  });
  await page.addInitScript(() => sessionStorage.setItem("flo:session", JSON.stringify({ token: "t", at: Date.now() })));
}
let answers = 0;
const LONG = Array.from({ length: 16 }, (_, i) => `Step ${i + 1}: open the settings and check that the backup runs every night.`).join("\n\n");
const answered = () => [200, { answer: LONG, sources: [], answerId: String(++answers).padStart(22, "a") }];

const CHECKS = [
  ["search: what is typed while the dialog still loads arrives in it", DESKTOP, async (page, base) => {
    await open(page, `${base}/en`);
    // From here on every script takes a moment, the dialog's among them.
    await page.route(/\/_next\/static\/.*\.js/, async (route) => {
      await new Promise((r) => setTimeout(r, 600));
      await route.continue();
    });
    await page.keyboard.type("/journal", { delay: 20 });
    assert.equal(await page.locator("dialog[open]").count(), 0, "the dialog was there before the typing ended: the check says nothing");
    const field = page.getByRole("combobox");
    await field.waitFor();
    await page.keyboard.type(" day", { delay: 20 });
    assert.equal(await field.inputValue(), "journal day");
    // Opened again, the earlier query is selected and the next letter replaces
    // it. Not closed with Escape: that empties a search field first.
    await page.mouse.click(5, 400);
    await page.locator("dialog[open]").waitFor({ state: "detached" });
    await page.keyboard.type("/kanban", { delay: 20 });
    assert.equal(await field.inputValue(), "kanban");
  }],
  ["search: the arrow keys keep the selected result in view", DESKTOP, async (page, base) => {
    await open(page, `${base}/en`);
    await page.keyboard.press("Control+k");
    const dialog = page.locator("dialog[open]");
    await dialog.getByRole("combobox").fill("back");
    const options = dialog.getByRole("option");
    await options.nth(8).waitFor();
    const selected = dialog.locator('[role="option"][aria-selected="true"]');
    for (const key of [...Array(9).fill("ArrowDown"), "Control+Home", "ArrowUp"]) {
      await page.keyboard.press(key);
      await settle(page);
      assert.ok(await inside(selected, "[role=listbox]"), `out of view after ${key}`);
    }
    // Another query starts at its first result.
    await page.keyboard.type("up");
    await settle(page);
    assert.equal(await selected.getAttribute("id"), await options.first().getAttribute("id"));
    assert.ok(await inside(selected, "[role=listbox]"), "out of view after typing");
    // The pointer selects, and leaves the list where it is.
    const top = () => dialog.getByRole("listbox").evaluate((el) => el.scrollTop);
    const list = await dialog.getByRole("listbox").boundingBox();
    await page.mouse.move(list.x + 60, list.y + list.height - 6);
    await page.mouse.move(list.x + 70, list.y + list.height - 5);
    await settle(page);
    assert.notEqual(await selected.getAttribute("id"), await options.first().getAttribute("id"), "the pointer selects");
    assert.equal(await top(), 0, "the list moved under the pointer");
  }],

  ["search: without its index it says so, “Try again” loads it and keeps the focus", PHONE, async (page, base) => {
    let calls = 0,
      reachable = false;
    await page.route(/\/api\/search-index\//, (route) => (calls++, reachable ? route.continue() : route.abort()));
    await open(page, `${base}/en/configuration`);
    await page.getByRole("button", { name: "Search docs" }).click();
    const dialog = page.locator("dialog[open]");
    const field = dialog.getByRole("combobox");
    await field.fill("backup");
    const failed = dialog.getByText("Search is not available right now.");
    await failed.waitFor();
    assert.equal(await dialog.getByRole("link", { name: "Browse all pages" }).getAttribute("href"), "/en/#alle-seiten");
    assert.deepEqual(await smallTargets(page, "dialog[open] :is(a, button)"), []);
    const again = dialog.getByRole("button", { name: "Try again" });
    // Still without a connection: the button waits with the focus on it.
    const before = calls;
    await again.focus();
    await again.press("Enter");
    await dialog.getByText("Loading …").waitFor();
    await failed.waitFor();
    assert.ok(calls > before, "nothing was loaded again");
    assert.ok(await again.evaluate((el) => el === document.activeElement), "the focus left the button");
    // The same with the pointer where a click gives a button no focus (Safari).
    await field.focus();
    await page.evaluate(() => addEventListener("mousedown", (e) => e.preventDefault(), { once: true }));
    await again.click();
    await dialog.getByText("Loading …").waitFor();
    assert.ok(await again.evaluate((el) => el === document.activeElement), "a click leaves the focus elsewhere");
    await failed.waitFor();
    // Back again: the results, and the focus in the field above them.
    reachable = true;
    await again.press("Enter");
    await dialog.getByRole("option").first().waitFor();
    assert.equal(await again.count(), 0);
    assert.ok(await field.evaluate((el) => el === document.activeElement), "the focus is not in the field");
    assert.equal(await field.inputValue(), "backup");
  }],

  ...[["1280 px", DESKTOP], ["820 px", TABLET], ["390 px", PHONE]].flatMap(([name, device]) =>
    // The first has a title too long for the phone menu's button.
    ["/en/sign-in", "/en/whats-new/2026-11"].map((path) => [`on this page: a click lands under the bars and marks its entry (${path}, ${name})`, device, async (page, base) => {
      await open(page, base + path);
      const inline = page.locator("details:has([data-toc=inline])");
      if (await inline.isVisible()) await inline.locator("summary").click();
      const link = page.locator("[data-toc] a:visible").nth(3);
      const id = (await link.getAttribute("href")).slice(1);
      await link.click();
      await page.waitForTimeout(300);
      const { top, bar } = await page.evaluate((heading) => {
        // The lowest edge of what sticks above the text.
        const sticky = [document.querySelector("header > div"), document.querySelector("nav[data-open] > button")];
        return {
          top: document.getElementById(heading).getBoundingClientRect().top,
          bar: Math.max(...sticky.filter((el) => el?.checkVisibility()).map((el) => el.getBoundingClientRect().bottom)),
        };
      }, id);
      assert.ok(top >= bar && top <= bar + 48, `the heading is at ${Math.round(top)} px, the bars end at ${Math.round(bar)} px`);
      const marked = await page.locator('[data-toc] a[aria-current="location"]').first().getAttribute("href");
      assert.equal(marked, `#${id}`, "the entry clicked is the one marked");
    }]),
  ),

  ["all releases: an old link leads to the release on its month's page, in the address's language", DESKTOP, async (page, base) => {
    await page.goto(`${base}/de/whats-new#v0-9-0`);
    await page.waitForURL(`${base}/de/whats-new/2026-11#v0-9-0`);
    await page.getByRole("heading", { name: /^#?\s*v0\.9\.0/ }).waitFor();
    // Back does not end in a circle.
    await open(page, `${base}/en/whats-new`);
    const link = page.locator("a[data-release]").first();
    const name = await link.textContent();
    await link.click();
    await page.waitForURL(/\/en\/whats-new\/\d{4}-\d{2}#v/);
    assert.ok(await page.getByRole("heading", { name }).isVisible());
    await page.goBack();
    await page.waitForURL(`${base}/en/whats-new`);
  }],

  ["/fr: German and English can both be chosen, a page without a translation links to the English one", DESKTOP, async (page, base) => {
    await open(page, `${base}/fr/configuration`);
    assert.equal(await page.getByRole("note").getByRole("link").getAttribute("href"), "/en/configuration");
    const english = page.getByRole("group", { name: "Language" }).getByRole("button", { name: "EN" });
    assert.equal(await english.getAttribute("aria-pressed"), "false");
    await english.click();
    await page.waitForURL(`${base}/en/configuration`);
    assert.equal(await english.getAttribute("aria-pressed"), "true");
  }],

  ["another language keeps the filter of a table and the heading", DESKTOP, async (page, base) => {
    await open(page, `${base}/en/environment-variables`);
    await page.getByRole("searchbox", { name: "Filter the table" }).fill("smtp port");
    const rows = page.locator("[data-prose] > .table tbody tr:visible");
    await page.waitForFunction(() => location.search !== "");
    const shown = await rows.count();
    await page.evaluate(() => history.replaceState(history.state, "", "#verwandte-seiten"));
    await page.getByRole("group", { name: "Language" }).getByRole("button", { name: "DE" }).click();
    await page.waitForURL(`${base}/de/environment-variables?filter=smtp+port#verwandte-seiten`);
    await page.waitForLoadState("networkidle");
    assert.equal(await page.getByRole("searchbox", { name: "Tabelle filtern" }).inputValue(), "smtp port");
    assert.ok(shown > 0);
    assert.equal(await rows.count(), shown);
  }],

  ["footer: links of the same name lead to the same place", DESKTOP, async (page, base) => {
    for (const lang of ["de", "en"]) {
      await open(page, `${base}/${lang}`);
      const links = await page.locator("footer a").evaluateAll((all) => all.map((a) => [a.textContent.trim(), a.href]));
      const names = [...new Map(links.map(([name, href]) => [`${name} ${href}`, name])).values()];
      assert.deepEqual(names.filter((name, i) => names.indexOf(name) !== i), [], lang);
    }
  }],

  ["phone menu: named, opens at the current page, Escape closes it", PHONE, async (page, base) => {
    await open(page, `${base}/en/sign-in`);
    const button = page.getByRole("button", { name: /^Menu: / });
    await button.click();
    const current = page.locator('nav[data-open] a[aria-current="page"]');
    assert.ok(await inside(current, "nav"), "the current page is not in view");
    assert.ok(await inside(button, "nav"), "the button to close it is not in view");
    await current.focus();
    // Backwards through the links, none behind the button.
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Shift+Tab");
      await settle(page);
      const [link, bar] = await button.evaluate((el) => [document.activeElement.getBoundingClientRect().top, el.getBoundingClientRect().bottom]);
      assert.ok(link >= bar - 1, `the focused link is at ${Math.round(link)} px, the button ends at ${Math.round(bar)} px`);
    }
    await page.keyboard.press("Escape");
    assert.equal(await button.getAttribute("aria-expanded"), "false");
    assert.ok(await button.evaluate((el) => el === document.activeElement), "the focus is not back on the button");
  }],

  ["phones: targets of at least 44 px", PHONE, async (page, base) => {
    await flo(page, answered);
    await open(page, `${base}/en/installation`);
    const small = [];
    const measure = async (selector) => {
      // The search and Flo's panel load with the first click.
      await page.locator(selector).filter({ visible: true }).first().waitFor();
      small.push(...(await smallTargets(page, selector)));
    };
    await measure('header :is(a, button), main :is(button, summary), main [role="group"] a, footer a');
    await page.locator("details:has([data-toc=inline]) summary").click();
    await measure("[data-toc] a");
    await page.evaluate(() => scrollTo(0, 0));
    await page.getByRole("button", { name: /^Menu: / }).click();
    await measure("nav[data-open] :is(a, button)");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Search docs" }).click();
    await measure("dialog[open] :is(a, button)");
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Ask Flo" }).click();
    await measure("dialog[open] :is(button, textarea)");
    await page.getByRole("button", { name: "How do I back up my instance?" }).click();
    await page.getByRole("button", { name: "No, not helpful" }).click();
    await measure("dialog[open] :is(button, textarea)");
    await open(page, `${base}/en`);
    await measure("section[aria-labelledby=beliebt] a");
    await open(page, `${base}/en/whats-new`);
    await measure("a[data-release]");
    assert.deepEqual(small, []);
  }],

  ["forced colours: the selected result, area and language stand out", { ...DESKTOP, forcedColors: "active" }, async (page, base) => {
    await open(page, `${base}/en/configuration`);
    const ground = (locator) => locator.evaluate((el) => getComputedStyle(el).backgroundColor);
    for (const group of ["nav[data-open] [role=group]", "header [role=group]"]) {
      const on = page.locator(`${group} button[aria-pressed=true]`),
        off = page.locator(`${group} button[aria-pressed=false]`).first();
      assert.notEqual(await ground(on), await ground(off), group);
    }
    await page.keyboard.press("Control+k");
    await page.getByRole("combobox").fill("backup");
    const outline = (selected) => page.locator(`dialog [role=option][aria-selected=${selected}]`).first().evaluate((el) => getComputedStyle(el).outlineStyle);
    await page.locator("dialog [role=option]").first().waitFor();
    await settle(page);
    assert.deepEqual([await outline(true), await outline(false)], ["solid", "none"]);
  }],

  ["Flo: an answer shows from its start, a rating leaves the conversation where it is", DESKTOP, async (page, base) => {
    await flo(page, answered);
    await open(page, `${base}/en/configuration`);
    await page.getByRole("button", { name: "Ask Flo" }).click();
    const dialog = page.locator("dialog[open]");
    const log = dialog.getByRole("region", { name: "Conversation with Flo" });
    const focusIn = () => dialog.evaluate((el) => el.contains(document.activeElement) && document.activeElement !== el);
    await dialog.getByRole("button", { name: "How do I back up my instance?" }).click();
    await dialog.getByText("Step 1:").waitFor();
    assert.ok(await focusIn(), "an example question drops the focus");
    await dialog.getByRole("textbox").fill("And then?");
    await dialog.getByRole("button", { name: "Send question" }).click();
    await dialog.getByText("Step 1:").nth(1).waitFor();
    await settle(page);
    assert.ok(await focusIn(), "the send button drops the focus");
    assert.ok(await inside(dialog.getByText("And then?"), "[role=region]"), "the answer does not show from its start");
    await dialog.getByRole("button", { name: "No, not helpful" }).first().click();
    await settle(page);
    const reason = dialog.getByRole("button", { name: "Wrong" });
    assert.ok(await reason.evaluate((el) => el === document.activeElement), "the reasons do not take the focus");
    assert.ok(await inside(reason, "[role=region]"), "the reasons are out of view");
    assert.ok(await log.evaluate((el) => el.scrollTop < el.scrollHeight - el.clientHeight - 50), "the conversation jumped to its end");
  }],

  ["Flo: “Try again” keeps the focus and what is typed, a stop keeps the question", DESKTOP, async (page, base) => {
    let status = 500;
    await page.clock.install();
    await flo(page, async () => {
      // The next question, typed while Flo is still looking.
      if (status === 500) await page.keyboard.type("And on a NAS?");
      return [status, { error: status === 503 ? "off" : "error" }];
    });
    await open(page, `${base}/en/configuration`);
    await page.getByRole("button", { name: "Ask Flo" }).click();
    const dialog = page.locator("dialog[open]");
    await dialog.getByRole("textbox").fill("Does it run on a Raspberry Pi?");
    await page.keyboard.press("Enter");
    const again = dialog.getByRole("button", { name: "Try again" });
    await again.waitFor();
    assert.equal(await dialog.getByRole("textbox").inputValue(), "And on a NAS?");
    status = 503;
    await again.focus();
    await again.press("Enter");
    const close = page.getByRole("button", { name: "Close notice" });
    await close.waitFor();
    assert.equal(await dialog.count(), 0);
    assert.ok(await close.evaluate((el) => el === document.activeElement), "the focus is not on the note");
    assert.ok(await page.getByRole("status").getByText("Does it run on a Raspberry Pi?").isVisible(), "the question is lost");
    // It waits for the reader (it used to leave after 12 seconds).
    await page.clock.fastForward(60000);
    assert.ok(await close.isVisible(), "the note left by itself");
    await close.click();
    assert.equal(await close.count(), 0);
  }],
];

// Runs them all; returns what is wrong, one line each.
export async function checkBehaviour(browser, base, only = "") {
  const failures = [];
  for (const [name, device, run] of CHECKS.filter(([n]) => n.includes(only))) {
    const context = await browser.newContext({ ...device, locale: "en-GB", reducedMotion: "reduce" });
    const page = await context.newPage();
    try {
      await run(page, base);
      console.log(`  ok    ${name}`);
    } catch (error) {
      const why = String(error?.message || error).split("\n").slice(0, 12).join("\n      ");
      console.log(`  FAIL  ${name}`);
      failures.push(`${name}: ${why}`);
    } finally {
      await context.close();
    }
  }
  return failures;
}
