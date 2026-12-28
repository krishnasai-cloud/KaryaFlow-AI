import React, {useEffect, useState} from "react";

const today = () => new Date(Date.now()+19800000).toISOString().slice(0,10);
function download(name:string, body:string) {
  const url=URL.createObjectURL(new Blob([body],{type:"text/plain;charset=utf-8"}));
  const a=document.createElement("a"); a.href=url; a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export function GuestExecution({close}:{close:()=>void}) {
  const [done,setDone]=useState<string[]>([]),[note,setNote]=useState("");
  const tasks=[["a","Collect project requirements"],["b","Prepare a checked assignment draft"],["c","Submit assignment"]];
  const i=done.length;
  return <section className="card desk guest-desk">
    <div className="line"><h2 className="grow">Try KaryaFlow execution</h2><button onClick={close}>Close</button></div>
    <p>Interactive sample · fictional data · no account, stored data or live AI calls.</p>
    <div className="desk-summary"><strong>{i} of 3 completed</strong><span>{i===3?"All steps complete":(2-i>0?2-i:0)+" blocked by prerequisites"}</span></div>
    {tasks.map(([id,title],n)=><div className="desk-task" key={id}><b>{title}</b><span>{done.includes(id)?"Completed (sample)":n===i?"Ready":"Waiting for "+tasks[n-1]?.[1]}</span></div>)}
    {i<3?<><label>Completion note<input value={note} onChange={e=>setNote(e.target.value)} placeholder="What did you finish?"/></label>
    <button className="primary" disabled={!note.trim()} onClick={()=>{setDone([...done,tasks[i][0]]);setNote("")}}>Confirm sample completion</button></>:<button className="soft" onClick={()=>setDone([])}>Restart example</button>}
  </section>;
}

export function ExecutionDesk({labels,title,data,onChange,disabled}:{labels:string[],title:string,data:any,onChange:(d:any)=>void,disabled:boolean}) {
  const [id,setId]=useState(""),[panel,setPanel]=useState("dependency"),[deps,setDeps]=useState<string[]>([]),
    [owner,setOwner]=useState(""),[ask,setAsk]=useState(""),[date,setDate]=useState(today),
    [doc,setDoc]=useState(""),[quote,setQuote]=useState(""),[deadline,setDeadline]=useState(""),
    [confirmed,setConfirmed]=useState(false),[note,setNote]=useState(""),[reply,setReply]=useState(""),[error,setError]=useState(""),[saving,setSaving]=useState(false);
  const desk=data.desk, metadata=data.execution||{}, tasks=data.tasks||[];
  const open=tasks.filter((t:any)=>!t.done);
  const selected=open.find((t:any)=>t.id===id), m=metadata[id]||{}, currentDoc=data.docs?.find((d:any)=>d.desk_hash===doc);
  useEffect(()=>{
    if(!open.some((t:any)=>t.id===id)) setId(desk?.rows?.[0]?.id||"");
  },[data,id]);
  useEffect(()=>{
    const item=metadata[id]||{};
    setDeps(item.depends_on||[]);setOwner(item.followup?.owner||"");setAsk(item.followup?.ask||"");
    setDate(item.followup?.check_on||today());setNote("");setReply("");setError("");
    setDoc("");setQuote("");setDeadline("");setConfirmed(false);
  },[id]);
  async function act(action:string,values:any) {
    if(disabled||saving||!id)return;
    setSaving(true);setError("");
    try{
      const r=await fetch("/api/execution",{method:"POST",headers:{"Content-Type":"application/json","x-flow":"1"},body:JSON.stringify({action,task_id:id,values}),signal:AbortSignal.timeout(15000)});
      const v=await r.json();
      if(!r.ok)throw Error(typeof v.detail==="string"?v.detail:"Could not save action. Refresh and try again.");
      onChange(v);
    }catch(e:any){setError(e.message||"Unable to save");}finally{setSaving(false);}
  }
  const busy=disabled||saving;
  if(!desk)return null;
  return <section className="card desk" aria-label="Execution desk">
    <div className="line"><h2 className="grow">{title}</h2><span className="desk-tag">Action & evidence</span></div>
    <div className="desk-summary"><b>{desk.ready} {labels[1]}</b><b>{desk.blocked} {labels[2]}</b><b>{desk.check_due} check-ins due</b></div>
    {!!desk.rows.length&&<div className="desk-rows">{desk.rows.slice(0,12).map((r:any)=><button className={"desk-task "+(id===r.id?"desk-selected":"")} key={r.id} onClick={()=>setId(r.id)}><b>{r.title}</b><span>{r.blocked?"Waiting on: "+r.roots.join(", "):labels[1]}{r.deadline?" · "+r.deadline:""}{r.check_due?" · Check-in due":""}</span></button>)}</div>}
    {!open.length?<p>Add a task or ask the AI Assistant to make a plan to begin.</p>:<>
      <label>Task<select value={id} onChange={e=>setId(e.target.value)}>{open.map((t:any)=><option key={t.id} value={t.id}>{t.title}</option>)}</select></label>
      <div className="desk-tabs">{[["dependency",labels[3]],["followup",labels[4]],["source",labels[5]],["evidence",labels[6]]].map(([k,label])=><button key={k} className={panel===k?"soft":""} aria-pressed={panel===k} onClick={()=>{setPanel(k);setError("")}}>{label}</button>)}</div>
      {selected&&panel==="dependency"&&<div className="desk-form">
        <p>Choose tasks that must finish before this one. The agent will skip blocked tasks.</p>
        <div className="desk-checks">{tasks.filter((t:any)=>t.id!==id&&(!t.done||deps.includes(t.id))).map((t:any)=><label key={t.id}><input type="checkbox" checked={deps.includes(t.id)} onChange={e=>setDeps(e.target.checked?[...deps,t.id]:deps.filter(x=>x!==t.id))}/>{t.title}</label>)}</div>
        <button className="primary" disabled={busy} onClick={()=>act("dependency",{depends_on:deps})}>Save prerequisites</button>
      </div>}
      {panel==="followup"&&<div className="desk-form">
        <div className="desk-fields"><label>Person or team<input maxLength={120} value={owner} onChange={e=>setOwner(e.target.value)} placeholder="Reviewer"/></label><label>Check-in date<input type="date" min={today()} value={date} onChange={e=>setDate(e.target.value)}/></label></div>
        <label>What do you need?<textarea maxLength={500} value={ask} onChange={e=>setAsk(e.target.value)} placeholder="Please confirm the requirements."/></label>
        <button className="primary" disabled={busy||!owner.trim()||!ask.trim()||!date} onClick={()=>act("followup",{owner,ask,check_on:date})}>Prepare follow-up draft</button>
        {m.followup&&<><p>Draft only — nothing has been sent.</p><pre>{m.followup.draft}</pre><button className="soft" onClick={()=>download("karyaflow-followup.txt",m.followup.draft)}>Download draft</button>
        {m.followup.resolved?<p>Resolved: {m.followup.reply}</p>:<><label>Record confirmed response<textarea maxLength={1000} value={reply} onChange={e=>setReply(e.target.value)}/></label><button disabled={busy||!reply.trim()} onClick={()=>act("resolve_followup",{reply})}>Resolve check-in</button></>}</>}
      </div>}
      {panel==="source"&&<div className="desk-form">
        <p>Link an exact source excerpt to a task. Ambiguous dates require your confirmation.</p>
        {!data.docs?.length?<p>Upload a document in Document intelligence first.</p>:<><label>Document<select value={doc} onChange={e=>{setDoc(e.target.value);setQuote("")}}><option value="">Select document</option>{data.docs.map((d:any,i:number)=><option key={i} value={d.desk_hash}>{d.name}</option>)}</select></label>
        {currentDoc&&<><details><summary>Read extracted document text</summary><pre>{currentDoc.text}</pre></details><label>Exact excerpt<textarea maxLength={500} value={quote} onChange={e=>setQuote(e.target.value)} placeholder="Copy the exact relevant sentence here."/></label><label>Confirmed deadline (optional if one ISO date is present)<input type="date" value={deadline} onChange={e=>{setDeadline(e.target.value);setConfirmed(false)}}/></label>{deadline&&<label className="desk-confirm"><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/>I checked this date against the document.</label>}<button className="primary" disabled={busy||!quote.trim()||(!!deadline&&!confirmed)} onClick={()=>act("source",{document_hash:doc,quote,date:deadline,confirmed})}>Link source and deadline</button></>}</>}
        {m.source&&<div className="desk-task"><b>{m.source.document} · {m.source.date}</b><span>{m.source.quote}</span><small>{m.source.date_basis}</small></div>}
      </div>}
      {panel==="evidence"&&<div className="desk-form">
        <p>Completion is user-confirmed, not independently verified by AI. Provide a note describing the actual deliverable.</p>
        <label>Completion evidence<textarea maxLength={1000} value={note} onChange={e=>setNote(e.target.value)} placeholder="Describe what you completed."/></label>
        <button className="primary" disabled={busy||!note.trim()||desk.rows.find((r:any)=>r.id===id)?.blocked} onClick={()=>act("evidence",{note})}>Complete and save receipt</button>
      </div>}
    </>}
    {error&&<p role="alert" className="desk-error">{error}</p>}
    {!!tasks.filter((t:any)=>metadata[t.id]?.receipt).length&&<details className="desk-receipts"><summary>{labels[7]}</summary>{tasks.filter((t:any)=>metadata[t.id]?.receipt).map((t:any)=>{const r=metadata[t.id].receipt;return <div key={t.id} className="desk-task"><b>{r.task}</b><span>{r.note}</span><small>{r.status} · {r.at}</small><button className="soft" onClick={()=>download("karyaflow-receipt.txt",JSON.stringify(r,null,2))}>Download receipt</button></div>})}</details>}
  </section>;
}
