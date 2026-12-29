import {chromium} from "@playwright/test";

import assert from "node:assert/strict";

const b=await chromium.launch({channel:"msedge",args:["--enable-unsafe-swiftshader"]});
const p=await b.newPage({viewport:{width:1440,height:940},reducedMotion:"reduce"});
p.setDefaultTimeout(32000);
const errors=[];
p.on("pageerror",e=>errors.push(e.name));
const base="http://127.0.0.1:8134";
const click=s=>p.locator(s).first().click();
const shot=async n=>{await p.waitForTimeout(450);await p.screenshot({path:"assets/3d-"+n+".png"})};
const scene=()=>p.waitForSelector('.cosmos[data-ready=true] canvas');
const state=async()=>await (await p.request.get(base+"/api/state")).json();
const tab=async i=>{if(!(await p.isVisible("aside")))await click(".bottom button:last-child");await click('[data-tab="'+i+'"]')};
const action=async s=>{let r=p.waitForResponse(r=>r.url().endsWith("/api/run"));await click(s);assert.equal((await r).status(),200);await p.waitForTimeout(200)};
const width=async w=>{await p.setViewportSize({width:w,height:w<500?910:980});await p.waitForTimeout(350);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)};
try{
 await p.goto(base);
 await scene();await shot("welcome");
 for(const w of [360,390,768,1024,1440]){await width(w);if(w===390)await shot("mobile")}
 await click(".begin");
 for(let i=0;i<5;i++){
   await scene();
   if(i===1)await click(".choices button:nth-child(3)");
   if(i===2)await click(".nodes button:nth-child(7)");
   await shot("chapter"+(i+1));
   await click(".tour .primary");
 }
 await scene();await shot("register");
 await click(".auth .switchAuth");
 await shot("demo-signin");
 await click(".judgeEntry");
 await p.waitForSelector(".judge");
 await scene();await shot("dashboard");
 const other=await b.newContext();
 const registration=await other.newPage();
 await registration.goto(base);
 await registration.locator(".begin").click();
 for(let i=0;i<5;i++)await registration.locator(".tour .primary").click();
 await registration.locator("[name=confirmPassword]").waitFor();
 const login=registration.waitForResponse(r=>r.url().endsWith("/api/demo/login"));
 await registration.locator(".auth .judgeEntry").click();
 const second=await login;
 await registration.locator(".judge").waitFor();
 assert.equal((await other.request.get(base+"/api/admin")).status(),403);
 assert.equal(second.status(),200);
 const otherState=async()=>await (await other.request.get(base+"/api/state")).json();
 assert.equal((await otherState()).temporaryDemo,true);
 const original=(await otherState()).tasks;
 assert.equal(original.length,6);
 assert.notEqual(original[0].id,(await state()).tasks[0].id);
 assert.equal((await p.request.get(base+"/api/admin")).status(),403);
 assert.equal((await state()).judge,true);
 assert.equal((await state()).temporaryDemo,true);
 await click('.judge button:has-text("Try a goal")');
 await action(".command .primary");
 await p.waitForSelector(".planReview");await shot("approval");
 assert.equal((await state()).pending.slots.length,6);
 await action(".overlay .primary");await scene();await shot("workflow");
 assert.equal((await state()).tasks.length,12);
 await tab(9);p.on("dialog",d=>d.accept());await action('button:has-text("Undo last schedule")');
 assert.equal((await state()).tasks.length,6);
 await tab(7);await click(".evidence:last-child summary");
 await p.selectOption(".evidence select",{index:2});await shot("document");
 await action(".evidence button");await action(".overlay .primary");
 assert.equal((await state()).tasks.length,7);
 await tab(9);await shot("receipt");
 await tab(0);await click("header [title=Theme]");await shot("dark");
 for(const w of [360,390,768,1024,1440]){await width(w);if(w===390)await shot("judge-mobile")}
 for(let i=0;i<12;i++){await tab(i);await width(1440)}
 await tab(1);await action("article [title=Focus]");
 await tab(6);await action(".studio .primary");await action(".studio .primary");
 await action(".studio button:last-child");
 await tab(0);
 const reset=p.waitForResponse(r=>r.url().endsWith("/api/demo/reset"));
 await click(".resetDemo");assert.equal((await reset).status(),200);
 await p.waitForTimeout(1600);
 assert.equal((await state()).tasks.length,6);
 assert.deepEqual((await otherState()).tasks,original);
 await other.request.post(base+"/api/logout",{headers:{"x-flow":"1"}});
 await other.close();
 assert.equal(errors.length,0);
 await p.request.post(base+"/api/logout",{headers:{"x-flow":"1"}});
 console.log("Real WebGL, chapters, judge, 6-slot approval, undo, document, routes and reset passed")
}finally{await b.close()}
