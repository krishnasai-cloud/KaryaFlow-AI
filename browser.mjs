import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "msedge",
  headless: true,
  args: [
    "--enable-unsafe-swiftshader",
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
  ],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 970 } });
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
p.setDefaultTimeout(15000);
await p.emulateMedia({ reducedMotion: "no-preference" });
p.on("response", (r) => {
  if (r.status() >= 400 && !r.url().endsWith("/api/state"))
    console.log("network", new URL(r.url()).pathname, r.status());
});
const click = (s) => p.locator(s).first().click();
const shot = async (name) => {
  await p.waitForTimeout(260);
  await p.screenshot({ path: "assets/" + name + ".png",fullPage:true });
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
// Respect the server's 25 POSTs per minute, including language changes.
const runs=[];
p.on("request",r=>{if(r.url().endsWith("/api/run")) runs.push(Date.now())});
async function act(sel) {
  if(runs.length>=22){
    const remaining=runs.at(-22)+61000-Date.now();
    if(remaining>0)await p.waitForTimeout(remaining);
  }
  const res = p.waitForResponse((r) => r.url().endsWith("/api/run"));
  await click(sel);
  const response = await res;
  assert.equal(response.status(), 200);
  await p.waitForTimeout(170);
}
try {
  await p.goto("http://127.0.0.1:8011");


  await p.waitForSelector(".begin");
  await p.waitForTimeout(1300);
  await shot("landing-3d");
  await click(".begin");
  await p.waitForSelector(".tour");
  await shot("tour");

  await p.emulateMedia({ reducedMotion: "reduce" });
  await click(".tour .line:first-child button:last-child");
  await shot("guest");
  await p.fill(".guest-desk input","Sample work");
  await click(".guest-desk .primary");
  assert.match(await p.innerText(".guest-desk"),/1 of 3/);
  await click(".guest-desk button");
  await width(390);
  for(const code of ["te","hi","ta","kn","ml","bn","mr","gu","pa","od","en"]){
    await p.selectOption("select",code);
    for(let n=0;n<5;n++){
      await overflow();
      if(n<4) await click(".tour .primary");
    }
    if(code!=="en") for(let n=0;n<4;n++) await click(".tour .line:last-child button:first-child");
  }
  await click(".tour .primary");
  console.log("splash and 11 mobile tours passed");
  await width(1440);
  await p.waitForSelector(".auth");
  for(const w of [360,390,768,1024,1440]){await width(w);await overflow()}
  for(const form of ["register","signin"]){
    await shot(form);
    const field=p.locator("[name=password]");
    assert.equal(await field.getAttribute("type"),"password");
    await field.fill("visibility-only");
    await p.locator(".eye").first().focus();
    await p.keyboard.press("Enter");
    assert.equal(await field.getAttribute("type"),"text");
    await click(".eye");
    assert.equal(await field.getAttribute("type"),"password");
    assert.equal(await field.inputValue(),"visibility-only");
    await field.fill("");
    if(form==="register"){
      const confirm=p.locator("[name=confirmPassword]");
      await p.locator(".eye").nth(1).click();
      assert.equal(await confirm.getAttribute("type"),"text");
      assert.equal(await field.getAttribute("type"),"password");
      await p.locator(".eye").nth(1).click();
      assert.equal(await confirm.getAttribute("type"),"password");
    }
    await click(".auth .switchAuth");
  }
  console.log("password visibility and auth widths passed");
  await width(390);
  await overflow();
  await p.fill("[name=name]", name);
  await p.fill("[name=password]", password);
  await p.fill("[name=confirmPassword]",await p.inputValue("[name=password]"));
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
  await p.waitForSelector(".planReview");
  await p.screenshot({path:"assets/day5-approval.png"});
  await act(".overlay .primary");
  await p.reload();
  await p.waitForSelector(".command");
  // The overview is today-only. Late evening plans can start tomorrow.
  await tab(1);
  await p.waitForSelector("article");
  assert.equal(await p.getAttribute("html", "lang"), "te-IN");
  assert.equal(await p.locator("article").count(), 4);
  await overflow();
  await tab(0);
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
  await click(".preferences summary");
  await p.fill(".preferences [name=focus]","18");
  await act(".preferences .soft");
  await shot("day5-settings");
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
  await p.waitForSelector(".desk");
  assert.equal(await p.locator("[data-tab='12'],.hub").count(),0);
  await shot("execution-desk");
  await click(".desk-tabs button:nth-child(2)");
  await p.fill(".desk-fields input:first-of-type:not([type=date])","Reviewer");
  await p.fill(".desk-form textarea","Please review the outline.");
  await actDesk();
  async function actDesk(){
    const response=p.waitForResponse(r=>r.url().endsWith("/api/execution"));
    await click(".desk-form .primary");
    assert.equal((await response).status(),200);
    await p.waitForSelector(".desk pre");
  }
  await shot("follow-up");
  await click(".task-export summary");
  for(const format of ["csv","md"]){
    await p.selectOption(".task-export select",format);
    const download=p.waitForEvent("download");
    await click(".task-export button");
    assert.equal((await download).suggestedFilename(),"KaryaFlow."+format);
    assert.ok((await p.innerText(".task-export pre")).length>0);
  }
  await click(".task-export summary");
  for (const w of [360,390,768,1024,1440]) {
    await width(w);
    for (let i = 0; i < 12; i++) {
      await tab(i);
      await overflow();
      if(w===1440) await shot("screen-"+i);
      if(w===360 && [0,5,9].includes(i)) await shot("compact-"+i);
    }
  }
  await tab(0);
  await click('header [title="Try again"]');
  await p.waitForSelector(".stats");
  await click(".series button:nth-child(2)");
  assert.equal(await p.getAttribute(".series button:nth-child(2)","aria-pressed"),"true");
  await click(".series button:first-child");
  await click("header [title=Theme]");await shot("dark");
  await width(390);
  for (const i of [4, 3, 2, 1, 0]) {
    await tab(i);
    await overflow();
  }
  console.log(
    "timer, completion, edit, calendar, approvals, memory, desk, responsive light mode passed",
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
  assert.equal(await p.locator('[data-tab="12"],.hub').count(),0);
  assert.equal((await p.request.get("http://127.0.0.1:8011/api/admin")).status(),403);
  await p.evaluate(async () => !!(await navigator.serviceWorker.ready));
  await tab(11);
  for(const outcome of ["dismissed","accepted"]){
    await p.evaluate(outcome=>{
      const event=new Event("beforeinstallprompt",{cancelable:true});
      event.prompt=()=>{window.promptCount=(window.promptCount||0)+1};
      event.userChoice=Promise.resolve({outcome});
      if(window.dispatchEvent(event))throw Error("Prompt not retained");
    },outcome);
    await click("[data-install=ready] button");
    await p.waitForSelector("[data-install="+outcome+"]");
  }
  assert.equal(await p.evaluate(()=>window.promptCount),2);
  await p.evaluate(()=>window.dispatchEvent(new Event("appinstalled")));
  await p.waitForSelector("[data-install=installed]");
  console.log("Synthetic install lifecycle passed");
  await shot("install-simulated");
  await p.context().setOffline(true);
  await p.reload();
  await p.waitForSelector(".loading .primary");
  await p.context().setOffline(false);
  await click(".loading .primary");
  await p.waitForSelector(".command");
  assert.equal(await p.getAttribute("html", "data-theme"), "dark");
  const admin=await browser.newPage({viewport:{width:1440,height:970}});
  admin.on("pageerror",e=>errors.push(e.message));
  await admin.goto("http://127.0.0.1:8011");
  await admin.click(".publicSign");
  await admin.fill("[name=name]",process.env.KARYA_ADMIN_USERS);
  await admin.fill("[name=password]",crypto.randomUUID());
  const rejected=admin.waitForResponse(r=>r.url().endsWith("/api/auth"));
  await admin.click(".auth .primary");
  assert.equal((await rejected).status(),401);
  await admin.waitForSelector(".auth [role=alert]");
  assert.equal(await admin.locator(".admin").count(),0);
  await admin.fill("[name=password]",process.env.QA_ADMIN_PASSWORD);
  await admin.click(".auth .primary");
  await admin.waitForSelector(".admin table");
  await admin.reload();
  await admin.waitForSelector(".admin table");
  await admin.fill(".admin input",name);
  assert.equal(await admin.locator(".admin tbody tr").count(),1);
  await admin.fill(".admin input","");
  assert.equal(await admin.locator(".hub section").count(),11);
  await admin.click(".system-events summary");
  await admin.screenshot({path:"assets/admin.png",fullPage:true});
  for(const width of [360,390,768,1024,1440]){
    await admin.setViewportSize({width,height:900});
    assert.equal(await admin.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
  }
  await admin.selectOption('[aria-label="Activity period"]',"7");
  await admin.waitForSelector(".admin .bars span:nth-child(7):last-child");
  await admin.selectOption('[aria-label="Feature filter"]',"created");
  assert.equal(await admin.locator(".admin tbody tr").count(),1);
  await admin.click("header [title=Theme]");
  await admin.waitForTimeout(550);
  assert.equal(await admin.getAttribute("html","data-theme"),"dark");
  await admin.screenshot({path:"assets/admin-dark.png"});
  await admin.click('[data-tab="0"]');
  await admin.waitForSelector(".command");
  await admin.click('[data-tab="12"]');
  await admin.waitForSelector(".admin table");
  await admin.click(".profile button");
  await admin.waitForSelector(".auth");
  assert.equal((await admin.request.get("http://127.0.0.1:8011/api/admin")).status(),401);
  console.log("invalid password, automatic admin landing, refresh, workspace round trip and logout passed");
  await admin.close();
  console.log("admin analytics, search, 11 cards and workspace return passed");
  assert.deepEqual(errors, []);
  console.log("recording, unavailable STT, sign out/in, offline shell passed");
} catch (e) {
  console.log(errors);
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
