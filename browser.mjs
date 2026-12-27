import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
  args: [
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 970 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(6500);
await p.emulateMedia({ reducedMotion: "no-preference" });
p.on("response", (r) => {
  if (r.status() >= 400 && !r.url().endsWith("/api/state"))
    console.log("network", new URL(r.url()).pathname, r.status());
});
const click = (s) => p.locator(s).first().click();
const shot = async (name) => {
  await p.waitForTimeout(450);
  await p.screenshot({ path: "assets/" + name + ".png" });
};
const width = async (w) =>
  p.setViewportSize({
    width: w,
    height: w === 1366 ? 768 : w === 1920 ? 1080 : w === 820 ? 1180 : 844,
  });
const overflow = async () =>
  assert.equal(
    await p.evaluate(() => document.body.scrollWidth - innerWidth),
    0,
  );
const name = "Asha",
  password = crypto.randomUUID();
const tab = async (i) => {
  if (!(await p.isVisible("aside"))) await click(".bottom button:last-child");
  await click('[data-tab="' + i + '"]');
  await p.waitForSelector('[data-tab="' + i + '"].active', {
    state: "attached",
  });
};
async function act(sel) {
  const res = p.waitForResponse((r) => r.url().endsWith("/api/run"));
  await click(sel);
  const response = await res;
  assert.equal(response.status(), 200);
  await p.waitForTimeout(170);
}
try {
  await p.goto("http://127.0.0.1:8011");
  await p.waitForSelector(".loading");
  const start=Date.now();
  await p.waitForSelector(".tour");
  assert.ok(Date.now()-start >= 600);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await width(390);
  for(const code of ["te","hi","ta","kn","ml","bn","mr","gu","pa","od","en"]){
    await p.selectOption("select",code);
    for(let n=0;n<4;n++){
      await overflow();
      if(n<3) await click(".tour .primary");
    }
    if(code!=="en") for(let n=0;n<3;n++) await click(".tour .line:last-child button:first-child");
  }
  await click(".tour .primary");
  console.log("splash and 11 mobile tours passed");
  await width(1440);
  await p.waitForSelector(".auth");
  await shot("signin");
  await width(390);
  await overflow();
  await p.fill("[name=name]", name);
  await p.fill("[name=password]", password);
  await click(".auth .primary");
  await p.waitForSelector(".command");
  await click(".quick summary");
  await click(".quick button");
  assert.equal(await p.inputValue("textarea"),"Plan my day");
  const switched=p.waitForResponse(r=>r.url().endsWith("/api/run"));
  await p.selectOption("select","te");
  await switched;
  await p.waitForFunction(()=>document.documentElement.lang==="te-IN");
  await p.fill("textarea","నాకు రేపు పరీక్ష ఉంది. ప్లాన్ తయారు చేయి.");
  await p.setInputFiles("input[type=file]", {
    name: "syllabus.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Algebra\nGeometry"),
  });
  await act(".command .primary");
  await p.reload();
  await p.waitForSelector("article");
  assert.equal(await p.getAttribute("html", "lang"), "te-IN");
  assert.equal(await p.locator("article").count(), 4);
  await overflow();
  await shot("mobile");
  for (const lang of [
    "te",
    "hi",
    "ta",
    "kn",
    "ml",
    "bn",
    "mr",
    "gu",
    "pa",
    "od",
    "en",
  ]) {
    if (lang !== "te") {
      const wait = p.waitForResponse((r) => r.url().endsWith("/api/run"));
      await p.selectOption("select", lang);
      assert.equal((await wait).status(), 200);
    }
    await p.waitForFunction(
      (l) => document.documentElement.lang.startsWith(l),
      lang === "od" ? "or" : lang,
    );
    await overflow();
    for (let i = 0; i < 12; i++) {
      await tab(i);
      await overflow();
    }
    await tab(0);
  }
  console.log("11 languages, mobile, registration, persisted planning passed");
  await width(1366);
  await tab(10);
  await click(".reviewTour");
  await click(".skipTour");
  await tab(0);
  console.log("settings replay passed");
  await p.waitForSelector(".toast", { state: "hidden" });
  await shot("desktop");
  await overflow();
  await tab(1);
  await act("article [title=Focus]");
  await tab(6);
  await act(".studio .primary");
  await act(".studio .primary");
  await act(".studio button:last-child");
  await tab(1);
  await act("article [aria-label=Complete]");
  await tab(1);
  assert.equal(await p.locator(".s32.task").count(), 1);
  await click("article [title=Edit]");
  await p.fill("[name=text]", "Practice geometry");
  await act(".overlay .primary");
  await tab(2);
  await click('.page button:has-text("Week")');
  assert.equal(await p.locator(".agenda").count(), 7);
  await click('.page button:has-text("Day")');
  assert.equal(await p.locator(".agenda").count(), 1);
  await click('.page button:has-text("Month")');
  assert.equal(await p.locator(".days p").count(), 7);
  assert.equal(await p.locator(".days p").last().textContent(), "Sat");
  await click("[title=Next]");
  await click("[title=Previous]");
  await click(".days button");
  await click(".agenda .soft");
  await p.fill("[name=text]", "Test event");
  await act(".overlay .primary");
  await act(".agenda [title=Delete]");
  await act(".overlay .primary");
  await tab(3);
  await p.fill("[placeholder=Search]", "Practice");
  await click("[title=Edit]");
  await p.fill("[name=text]", "Review");
  await act(".overlay .primary");
  await act(".heading button");
  await act(".overlay button:first-child");
  await tab(9);
  assert.equal(await p.locator(".hub section").count(), 11);
  for (const w of [1920, 1366, 820]) {
    await width(w);
    for (let i = 0; i < 12; i++) {
      await tab(i);
      await overflow();
    }
  }
  await tab(0);
  await click('header [title="Try again"]');
  await p.waitForSelector(".stats");
  await click("header [title=Theme]");
  await width(390);
  for (const i of [4, 3, 2, 1, 0]) {
    await tab(i);
    await overflow();
  }
  console.log(
    "timer, completion, edit, calendar, approvals, memory, hub, responsive light mode passed",
  );
  await act(".next button:has(svg.lucide-chart-no-axes-combined)");
  await p.locator(".reply").waitFor();
  await act(".next input");
  assert.equal(await p.locator(".next input").isChecked(), true);
  await click('.composer button[title="Voice command"]');
  await p.waitForSelector(".m19");
  await click(".composer [title=Stop]");
  await p.waitForSelector(".warning");
  await click("header [title=Profile]");
  await click(".pop button:last-child");
  await p.waitForSelector(".landing");

  await p.fill("[name=name]", name);
  await p.fill("[name=password]", password);
  await click(".auth .primary");
  await p.waitForSelector(".command");
  await p.evaluate(async () => !!(await navigator.serviceWorker.ready));
  await p.context().setOffline(true);
  await p.reload();
  await p.waitForSelector(".loading .primary");
  await p.context().setOffline(false);
  await click(".loading .primary");
  await p.waitForSelector(".command");
  assert.equal(await p.getAttribute("html", "data-theme"), "dark");
  assert.deepEqual(errors, []);
  console.log("recording, unavailable STT, sign out/in, offline shell passed");
} catch (e) {
  console.log(
    "failed at",
    await p
      .locator("nav .active")
      .textContent()
      .catch(() => ""),
  );
  await shot("failure");
  throw e;
} finally {
  await browser.close();
}
