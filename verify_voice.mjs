// Use only the non-sensitive test WAV from live_products.py audio.
import { chromium } from "@playwright/test";
import { resolve } from "node:path";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "msedge",
  headless: true,
  args: [
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
    "--use-file-for-fake-audio-capture=" + resolve("qa-te.wav") + "%noloop",
  ],
});
const p = await b.newPage({
  viewport: { width: 1550, height: 1080 },
  reducedMotion: "reduce",
});
p.setDefaultTimeout(90000);
const click = (s) => p.locator(s).first().click();
const wait = (path) =>
  p.waitForResponse((r) => r.url().endsWith("/api/" + path));
try {
  await p.goto("http://127.0.0.1:8000");
  await p.click(".begin");
  await p.click(".skipTour");
  await p.fill("[name=name]", "study-" + crypto.randomUUID().slice(0, 7));
  await p.fill("[name=password]", crypto.randomUUID());
  await p.fill("[name=confirmPassword]",await p.inputValue("[name=password]"));
  await click(".auth .primary");
  await click(".heading .soft");
  await p.fill("[name=text]", "Practice algebra questions for exam");
  await click(".overlay .primary");
  await p.waitForSelector("article");
  await p.setInputFiles("input[type=file]", "qa-syllabus.png");
  await click('.composer [title="Voice command"]');
  await p.waitForSelector(".m19");
  await p.waitForTimeout(6900);
  const transcription = wait("listen");
  await click('.composer [title="Stop"]');
  const r = await (await transcription).json();
  console.log("STT", r.lang, r.text);
  assert.equal(r.lang, "te");
  assert.ok(r.text.includes("పరీక్ష"));
  const changed=wait("run");
  await p.selectOption("select","te");
  assert.equal((await changed).status(),200);
  await p.waitForFunction(()=>document.documentElement.lang==="te-IN");
  const plan = wait("run");
  await click(".command .primary");
  let d = await (await plan).json();
  if(d.pending?.op==="schedule"){
    const approved=p.waitForResponse(r=>r.url().endsWith("/api/run"));
    await p.click(".overlay .primary");
    d=await (await approved).json();
  }
  console.log(
    "Plan",
    d.last?.method,
    d.last?.matches,
    d.last?.decision,
    d.last?.reply,
    d.docs?.at(-1)?.source,
    d.tasks?.map((t) => t.title),
    d.hub,
  );
  assert.equal(d.last.method, "Sarvam 105B");
  assert.equal(d.docs.at(-1).source, "Sarvam Vision");
  assert.ok(d.last.ids.length >= 2);
  const audio = wait("run");
  await click(".reply + button");
  const voice = await (await audio).json();
  console.log("Bulbul", voice.audio?.length, voice.admin);
  assert.ok(voice.audio?.length > 512);
  await p.waitForSelector(".notice", { timeout: 6000 });
  await p.waitForTimeout(1000);
  await p.reload();
  await p.waitForSelector("article");
  await p.screenshot({ path: "assets/telugu-voice.png", fullPage: true });
  assert.equal(await p.locator('[data-tab="12"]').count(),0);
  console.log("Voice workflow passed");
} finally {
  await b.close();
}
