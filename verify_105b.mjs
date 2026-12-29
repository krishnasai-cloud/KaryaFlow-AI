// Explicit live test. Creates a separate local account and consumes one planning request.
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "msedge", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1080 },
    reducedMotion: "reduce",
  });
  const name = "exam-" + crypto.randomUUID().slice(0, 8);
  await page.goto("http://127.0.0.1:8000/");
  await page.click(".begin");
  await page.click(".skipTour");
  await page.fill("[name=name]", name);
  await page.fill("[name=password]", crypto.randomUUID());
  await page.fill("[name=confirmPassword]",await page.inputValue("[name=password]"));
  await page.click(".auth .primary");
  await page.waitForSelector(".command");
  const goal =
    "I have an exam tomorrow and haven't started studying. Create a study plan.";
  await page.fill("textarea", goal);
  const res = page.waitForResponse((r) => r.url().endsWith("/api/run"), {
    timeout: 75000,
  });
  await page.click(".command .primary");
  const response = await res;
  let d = await response.json();
  if(d.pending?.op==="schedule"){
    const approved=page.waitForResponse(r=>r.url().endsWith("/api/run"));
    await page.click(".overlay .primary");
    d=await (await approved).json();
  }
  console.log(
    "API",
    response.status(),
    "account",
    name,
    "method",
    d.last?.method,
    "hub",
    d.hub?.["105B"],
  );
  assert.equal(response.status(), 200);
  assert.equal(d.last.method, "Sarvam 105B");
  assert.equal(d.hub, undefined);
  assert.equal(d.admin,false);
  assert.ok(d.tasks.length >= 2);
  const tomorrow = new Date(Date.parse(d.last.at.slice(0, 10)) + 86400000)
    .toISOString()
    .slice(0, 10);
  for (const [i, t] of d.tasks.entries()) {
    assert.equal(t.deadline, tomorrow);
    assert.ok(t.priority >= 1 && t.priority <= 3 && !t.done && t.urgent);
    assert.ok(t.end.slice(0, 10) <= tomorrow && t.end > t.start);
    if (i)
      assert.ok(Date.parse(t.start) >= Date.parse(d.tasks[i - 1].end) + 300000);
  }
  console.log(
    "Saved",
    d.tasks.map((t) => [t.title, t.start, t.end, t.deadline, t.priority]),
  );
  await page.reload();
  const after = await (
    await page.request.get("http://127.0.0.1:8000/api/state")
  ).json();
  assert.deepEqual(after.tasks, d.tasks);
  assert.deepEqual(
    after.last.ids,
    d.tasks.map((t) => t.id),
  );
  await page.waitForSelector(".command");
  for (const t of d.tasks.filter(
    (t) => t.start.slice(0, 10) === d.last.at.slice(0, 10),
  )) {
    await page
      .locator("article")
      .filter({ hasText: t.title })
      .first()
      .waitFor();
  }
  const count = await page.locator("article").count();
  assert.ok(count > 0);
  console.log("Overview rows after reload", count);
  await page.screenshot({ path: "assets/exam-105b.png", fullPage: true });
  await page.click('[data-tab="1"]');
  assert.equal(await page.locator("article").count(), d.tasks.length);
  assert.equal(await page.locator('[data-tab="12"]').count(),0);
  console.log("Verified stored tasks and restricted console");
  await page.request.post("http://127.0.0.1:8000/api/logout", {
    headers: { "x-flow": "1" },
    data: {},
  });
} finally {
  await browser.close();
}
