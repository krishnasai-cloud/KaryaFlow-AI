from core import *
from copy import deepcopy
from functools import wraps
from execution_desk import evidence_lines, DeskError, apply as desk_apply, desk_view, require_ready, remove_task, source_hash

running = {}


def track(node):
    @wraps(node)
    def measured(s):
        if s.get("actor"):
            running[s["actor"]] = node.__name__
        return node(s)

    return measured


def audit(d, op, start, status, trace, ids):
    event = dict(
        at=stamp(),
        op=op,
        ms=round((time.monotonic() - start) * 1000),
        status=status,
        trace=trace,
        ids=ids,
    )
    d["events"] = (d.get("events", []) + [event])[-60:]


@app.get("/api/stage")
def stage(req: Request):
    return dict(stage=running.get(account(req).name))


def schedule_version(d):
    return digest(json.dumps([d["tasks"], d.get("execution"), d["sessions"]], sort_keys=True))


def execute(s):
    d, x, p = s["d"], s["x"], s.get("plan")
    op = x.op
    t = next((a for a in d["tasks"] if a["id"] == x.id), None)
    reply = ""
    if t and (op == "complete" or op == "progress" and x.custom):
        try:
            require_ready(d, t["id"])
        except DeskError as exc:
            raise HTTPException(409, str(exc))
    if op in ("complete", "delete") and not t:
        raise HTTPException(404, "Task missing")
    if s["slots"]:
        for slot in s["slots"]:
            d["tasks"] = [a for a in d["tasks"] if a["id"] != slot["id"]] + [slot]
        if op=="add" and x.quote:
            doc=d["docs"][-1] if d["docs"] else None
            if not doc or x.document_key!=source_hash(doc) or x.quote not in doc["text"]:
                raise HTTPException(409,"Document changed")
            tid=s["slots"][0]["id"]
            meta=d.setdefault("execution",{}).setdefault(tid,{})
            meta["source"]=dict(document=doc["name"],document_hash=x.document_key,quote=x.quote,
                date=x.confirmed_due,date_basis="reviewed ISO date" if x.confirmed_due else "excerpt only",linked_at=stamp())
        elif op == "add" and d["docs"]:
            prior = d.get("last") or {}
            doc = d["docs"][-1]
            if (prior.get("intent") == "actions" and x.text in doc["text"]
                    and x.text in [v.strip() for v in prior["reply"].splitlines()]):
                meta = d.setdefault("execution", {}).setdefault(s["slots"][0]["id"], {})
                meta["source"] = dict(document=doc["name"], document_hash=source_hash(doc),
                                      quote=x.text, date=None, date_basis="excerpt only", linked_at=stamp())
        n = len(s["slots"])
        reply = (
            f"{n} సమయాలు కేటాయించాను. మొదటి పనితో ప్రారంభించండి."
            if d["lang"] == "te"
            else f"Scheduled {n} blocks. Start with the first one."
        )
        if p and p.action == "schedule" and p.text and s["method"] == "Sarvam 105B":
            reply = p.text
        elif p and p.text.startswith("Draft ·"):
            reply += "\n\n" + p.text
    elif op == "undo":
        change = d.get("_undo")
        if not change or x.id != change["id"] or schedule_version(d) != change["after"]:
            raise HTTPException(409, "Schedule changed or undo expired")
        restored={t["id"] for t in change["before"]}
        for task in d["tasks"]:
            if task["id"] not in restored:
                d.get("execution",{}).pop(task["id"],None)
        d["tasks"] = change["before"]
        del d["_undo"]
        reply = "Previous schedule restored."
    elif op == "agent":
        reply = p.text
    elif op == "reschedule":
        reply = "No overdue blocks."
    elif op == "report":
        a = s["analysis"]
        reply = f"Today · {a['completed']} completed · {a['focus']} timer minutes · {a['late']} overdue · Risk {a['risk']}/100"
    elif op == "selectDoc":
        if not x.id.isdigit() or int(x.id) >= len(d["docs"]):
            raise HTTPException(404, "Document missing")
        d["docs"].append(d["docs"].pop(int(x.id)))
    elif op == "progress":
        if not t or t["done"]:
            raise HTTPException(409, "Task unavailable")
        t["active"] = x.custom
    elif op == "removeGoal":
        if not x.id.isdigit() or int(x.id) >= len(d["history"]):
            raise HTTPException(404, "Memory missing")
        d["pending"] = dict(
            op=op,
            id=x.id,
            label=d["history"][int(x.id)]["goal"],
            nonce=secrets.token_hex(12),
        )
    elif op == "complete":
        if not t["done"]:
            t["done"] = stamp()
    elif op in ("delete", "removeDoc", "forget"):
        d["pending"] = dict(
            op=op,
            id=x.id,
            label=t["title"]
            if op == "delete"
            else "latest document"
            if op == "removeDoc"
            else "goal history",
            nonce=secrets.token_hex(12),
        )
    elif op == "cancel":
        d.pop("pending", None)
    elif op == "approve":
        pending = d.pop("pending", {})
        if pending.get("nonce") != x.id:
            raise HTTPException(409, "Approval expired")
        if pending["op"] == "delete":
            d["tasks"] = [a for a in d["tasks"] if a["id"] != pending["id"]]
            remove_task(d, pending["id"])
            for child in d["tasks"]:
                if child.get("parent") == pending["id"]:
                    child["parent"] = ""
        if pending["op"] == "removeGoal":
            d["history"].pop(int(pending["id"]))
        if pending["op"] == "forget":
            d["history"] = []
        if pending["op"] == "removeDoc" and d["docs"]:
            removed = d["docs"].pop()
            h = source_hash(removed)
            for m in d.get("execution", {}).values():
                if (m.get("source") or {}).get("document_hash") == h:
                    m.pop("source", None)
                if (m.get("receipt", {}).get("source") or {}).get("document_hash") == h:
                    m["receipt"]["source"] = None
    elif op=="preferences":
        if x.preferences:
            d["preferences"]=x.preferences.model_dump()
        else:
            d.pop("preferences",None)
    elif op == "auto":
        d["auto"] = not d.get("auto", False)
    elif op == "editGoal":
        if not x.id.isdigit() or int(x.id) >= len(d["history"]):
            raise HTTPException(409, "Refresh history")
        d["history"][int(x.id)]["goal"] = x.text
    elif op == "memory":
        d["memory"] = not d["memory"]
    elif op == "focus":
        if not x.custom:
            t = t or s["analysis"]["next"]
        if t:
            try:
                require_ready(d, t["id"])
            except DeskError as exc:
                raise HTTPException(409, str(exc))
        if d["sessions"] and (
            d["sessions"][-1].get("paused")
            or d["sessions"][-1].get("ended", d["sessions"][-1]["end"]) > stamp()
        ):
            raise HTTPException(409, "A timer is already running")
        length = (
            min(t["minutes"], s["analysis"]["minutes"])
            if t and not x.custom
            else x.minutes
        )
        if t and not t["done"]:
            t["active"] = True
        d["sessions"].append(
            dict(
                title=t["title"] if t else "Focus",
                start=stamp(),
                end=(now() + timedelta(minutes=length)).isoformat(),
            )
        )
        reply = f"Focus timer started for {length} minutes."
    elif op in ("stop", "pause", "resume"):
        if not d["sessions"]:
            raise HTTPException(409, "No timer")
        f = d["sessions"][-1]
        if f.get("ended") or not f.get("paused") and f["end"] <= stamp():
            raise HTTPException(409, "Timer ended")
        if op == "pause":
            f.setdefault("paused", stamp())
        else:
            if f.get("paused"):
                gap = now() - datetime.fromisoformat(f.pop("paused"))
                f["gap"] = f.get("gap", 0) + int(gap.total_seconds())
                f["end"] = (datetime.fromisoformat(f["end"]) + gap).isoformat()
            if op == "stop":
                f["ended"] = stamp()
    elif op == "translate":
        reply = translate(d, x.text) or "Translation unavailable"
    if (
        reply
        and d["lang"] != "en"
        and op in ("report", "focus", "reschedule", "add", "edit", "agent")
        and not (
            op == "agent"
            and (not s["slots"] or (s["method"] == "Sarvam 105B" and p.text))
        )
        and not (d["lang"] == "te" and s["slots"])
    ):
        reply = translate(d, reply) or (
            study[d["lang"]].split("|")[-1] + f" · {len(s['slots'])}"
            if s["slots"]
            else reply
        )
    return dict(d=d, reply=reply, trace=s["trace"] + ["Execution · " + op])


def evaluate(s):
    d = s["d"]
    x = s["x"]
    index = {t["id"]: t for t in d["tasks"]}
    valid = len(index) == len(d["tasks"]) and all(
        index.get(t["id"]) == t and t["start"] < t["end"] for t in s["slots"]
    )
    if x.op == "complete":
        valid = valid and bool(index[x.id]["done"])
    if x.op == "focus":
        valid = valid and d["sessions"][-1]["end"] > stamp()
    if not valid:
        raise HTTPException(500, "Result verification failed")
    from products import review

    improvement = (
        review(d, s["slots"])
        if x.op == "agent" and s["method"] == "Sarvam 105B"
        else ""
    )
    return dict(
        d=d,
        improvement=improvement,
        trace=s["trace"] + ["Evaluation"],
        analysis=stats(d),
    )


def remember(s):
    d, x = s["d"], s["x"]
    trace = s["trace"] + ["Memory"]
    d["last"] = dict(
        at=stamp(),
        trace=trace,
        method=s["method"],
        decision=s.get("decision", {}),
        improvement=s.get("improvement", ""),
        intent=x.intent,
        recommended_minutes=s["analysis"]["minutes"],
        risk=s["analysis"]["risk"],
        matches=sum("similarity" in m for m in s.get("related", [])),
        reply=s["reply"],
        source=s.get("source", ""),
        ids=[a["id"] for a in s["slots"]],
    )
    if (
        d["memory"]
        and x.text
        and x.op in ("agent", "add", "edit", "report", "focus", "reschedule")
    ):
        d["history"] = ([*d["history"], dict(**d["last"], goal=x.text)])[-30:]
    return dict(d=d)


def checkpoint(s):
    d, x = s["d"], s["x"]
    pending = d.get("pending") or {}
    if x.op=="approve" and pending.get("op")=="schedule":
        if (x.id!=pending["nonce"] or schedule_version(d)!=pending["version"]
                or stamp()>pending["expires"] or any(t["end"]<=stamp() for t in pending["slots"])):
            raise HTTPException(409, "Preview expired. Cancel and plan again.")
        d.pop("pending")
        command = Command.model_validate(pending["command"])
        return dict(d=d, x=command, slots=pending["slots"], method=pending["method"],
                    source=pending["source"], plan=Plan.model_validate(pending["plan"]) if pending["plan"] else None,
                    trace=pending["trace"][:-1]+["Scheduling · approved"])
    if x.review_plan and s["slots"] and (x.op in ("agent","reschedule") or (x.op=="add" and x.quote)):
        d["pending"] = dict(op="schedule",nonce=secrets.token_hex(12), version=schedule_version(d),
            expires=(now()+timedelta(minutes=10)).isoformat(), label=x.text, slots=s["slots"],
            method=s["method"],source=s.get("source",""),command=x.model_dump(mode="json"),
            plan=s["plan"].model_dump(mode="json") if s.get("plan") else None,trace=s["trace"])
        if s["method"]=="Local rules" and x.op=="agent" and d["lang"]=="en":
            d["pending"]["notice"]="Local planning · Review dates before approving. Unspecified dates remain open."
        d["last"]=dict(at=stamp(),trace=s["trace"]+["Awaiting approval"],method=s["method"],
                       reply="",ids=[],source=s.get("source",""),intent=x.intent,risk=s["analysis"]["risk"])
        return dict(d=d, trace=d["last"]["trace"])
    return dict(trace=s["trace"])


graph = StateGraph(State)
prev = START
for node in (
    supervisor,
    document,
    detect,
    planning,
    schedule,
    checkpoint,
    execute,
    evaluate,
    remember,
):
    graph.add_node(node.__name__, track(node))
    if prev=="checkpoint":
        graph.add_conditional_edges(prev, lambda s: END if (s["d"].get("pending") or {}).get("op")=="schedule" and s["x"].op!="cancel" else "execute")
    else:
        graph.add_edge(prev, node.__name__)
    prev = node.__name__
graph.add_edge(prev, END)
workflow = graph.compile()


def judge_workspace():
    """Generate fictional examples with the same scheduler and tools as ordinary tasks."""
    d=dict(judge=True, tasks=[],history=[],hub={},sessions=[],lang="en",memory=True,
           preferences=Preferences(focus=15).model_dump(),docs=[])
    today=now()
    due=(today+timedelta(days=3)).date().isoformat()
    doc=dict(name="Sample - course office.txt",source="Local",
             text=f"From: Sample Course Office\nTo: Demo student\nSubject: Portfolio review\nSubmit the portfolio by {due}")
    d["docs"].append(doc)
    def apply_command(**fields):
        d.update(workflow.invoke(dict(d=d,x=Command(**fields)))["d"])
    for title,offset in [("Read assignment brief",-90),("Outline assignment",-40),
                         ("Rehearse interview answers",15),("Project submission checklist",50),
                         ("Daily focus session",90),("Ask reviewer for feedback",125)]:
        apply_command(op="add",text="Sample · "+title,start=today+timedelta(minutes=offset),minutes=15)
        if offset==-90:
            apply_command(op="complete",id=d["tasks"][-1]["id"])
    desk_apply(d,"followup",d["tasks"][-1]["id"],
               dict(owner="Sample reviewer",ask="Could you review the project outline?",
                    check_on=today.date().isoformat()),stamp())
    desk_apply(d,"source",d["tasks"][3]["id"],dict(document_hash=source_hash(doc),
               quote=doc["text"].splitlines()[-1],date=due,confirmed=True),stamp())
    d.pop("last",None)  # Samples are not a live agent response.
    return d


@app.post("/api/demo/login")
def demo_login(req: Request,response: Response):
    """Issue a new disposable identity. No registered user's session or password is reused."""
    if req.cookies.get("flow"):
        try:
            account(req)
        except HTTPException as exc:
            if exc.status_code!=401:
                raise
        else:
            raise HTTPException(409,"Sign out before starting a demo")
    now_s=int(time.time())
    hour=now_s//3600
    name=DEMO_PREFIX+secrets.token_hex(20)
    token=secrets.token_urlsafe(32)
    with db.begin() as conn:
        demo_charge(conn,"starts:"+str(hour),100,(hour+1)*3600)
        d=judge_workspace()
        d["_demo_id"]=name
        conn.execute(users.insert().values(name=name,password=None,token=digest(token),
                     state=d,version=0,expiry=now_s+DEMO_TTL))
    response.set_cookie("flow",token,max_age=DEMO_TTL,httponly=True,samesite="strict",
                        secure=HOSTED or os.getenv("SECURE_COOKIE")=="1")
    return {"ready":True}


@app.post("/api/demo/reset")
def reset_demo(req: Request):
    u=account(req)
    if u.state.get("judge") is not True or is_admin(u.name):
        raise HTTPException(403,"Demo workspace required")
    if u.name in running:
        raise HTTPException(409,"Operation already running")
    u.state.clear()
    u.state.update(judge_workspace())
    if u.name.startswith(DEMO_PREFIX):
        u.state["_demo_id"]=u.name
    save(u,{"demoReset":1})
    return view(u)


def view(u):
    d = u.state
    return dict(
        **{k: v for k, v in d.items() if k not in ("docs", "applied", "hub", "_undo", "_demo_id")},
        undoId=d["_undo"]["id"] if d.get("_undo") and d["_undo"]["after"]==schedule_version(d) else None,
        name="Judge" if u.name.startswith(DEMO_PREFIX) else u.name,
        temporaryDemo=u.name.startswith(DEMO_PREFIX),
        analysis=stats(d),
        admin=not d.get("judge") and is_admin(u.name),
        studioPending=bool(d["hub"].get("Content Studio",{}).get("job")),
        **(dict(provider=availability(),hub=d["hub"]) if not d.get("judge") and is_admin(u.name) else {}),
        evidence=evidence_lines(d["docs"][-1]) if d["docs"] else [],
        docs=[dict(**doc, desk_hash=source_hash(doc)) for doc in d["docs"]],
        desk=desk_view(d, stamp()[:10]),
    )


@app.get("/api/state")
def state(req: Request):
    return view(account(req))


class DeskAction(BaseModel):
    action: Literal["dependency", "followup", "resolve_followup", "source", "evidence"]
    task_id: str = Field(max_length=80)
    values: dict = Field(default_factory=dict)


@app.post("/api/execution")
def execution_route(req: Request, x: DeskAction):
    u = account(req)
    if u.name in running or u.state.get("pending"):
        raise HTTPException(409, "Resolve the current operation first")
    started = time.monotonic()
    try:
        desk_apply(u.state, x.action, x.task_id, x.values, stamp())
    except DeskError as exc:
        raise HTTPException(422, str(exc))
    audit(u.state, "execution:" + x.action, started, "ok",
          ["Execution desk", "Account state persisted"], [x.task_id])
    save(u, {{"evidence":"completed","followup":"draft"}.get(x.action,x.action):1})
    return view(u)


@app.post("/api/run")
def run(req: Request, payload: str = Form(), file: UploadFile | None = File(None)):
    u = account(req)
    try:
        x = Command.model_validate_json(payload)
    except ValueError:
        raise HTTPException(422, "Check command, title and duration")
    request_id = req.headers.get("x-request-id", "")[:80]
    if request_id and request_id in u.state.get("applied", []):
        return view(u)
    if u.name in running:
        raise HTTPException(409, "Operation already running")
    if u.state.get("judge") and x.op in ("agent","reschedule"):
        x.review_plan=True
    if x.op in ("agent", "speak", "upload", "translate") or (x.op == "approve" and (u.state.get("pending") or {}).get("action") == "study"):
        provider_budget(u)
    if x.op == "speak":
        r = call(
            u.state,
            "Bulbul",
            "text-to-speech",
            json=dict(
                text=x.text[:500],
                model="bulbul:v4-flash",
                speaker="simran_en_customer",
                language_code=u.state["lang"] + "-IN",
            ),
        )
        save(u,{"read_aloud":1})
        return dict(**view(u), audio=r["audios"][0] if r and r.get("audios") else "")
    if u.state.get("pending") and x.op not in ("approve", "cancel"):
        raise HTTPException(409, "Resolve pending deletion first")
    if file and x.op not in ("agent", "upload"):
        raise HTTPException(400, "Attach documents to goals only")
    start = time.monotonic()
    requested = x.op
    before = deepcopy(u.state)
    pending = u.state.get("pending") or {}
    if pending.get("op") == "proposal" and x.op == "approve":
        if pending["nonce"] != x.id:
            raise HTTPException(409, "Approval expired")
        op = {"task": "add", "study": "agent", "reschedule": "reschedule"}[
            pending["action"]
        ]
        x = Command(op=op, text=pending["label"], lang=u.state["lang"])
        u.state.pop("pending")

    try:
        result = workflow.invoke(dict(d=u.state, x=x, file=file, actor=u.name))
        u.state.update(result["d"])
        if request_id:
            u.state["applied"] = (u.state.get("applied", []) + [request_id])[-32:]
        audit(
            u.state,
            x.op,
            start,
            "pending" if u.state.get("pending") else "ok",
            result["trace"],
            u.state["last"]["ids"],
        )
    except HTTPException as exc:
        before["hub"] = u.state["hub"]
        u.state.clear()
        u.state.update(before)
        audit(
            u.state,
            x.op,
            start,
            str(exc.status_code),
            [running.get(u.name, "supervisor")],
            [],
        )
        save(u, {"agentError":1} if requested=="agent" else None)
        raise
    finally:
        running.pop(u.name, None)
    if before["tasks"] != u.state["tasks"]:
        u.state.pop("_undo", None)
        if x.op in ("edit", "reschedule") or (requested=="approve" and pending.get("op")=="schedule"):
            u.state["_undo"] = dict(id=secrets.token_hex(12), before=before["tasks"],
                                    after=schedule_version(u.state))
    old={t["id"]:t for t in before["tasks"]}
    tasks=u.state["tasks"]
    usage = {requested:1, "created":sum(t["id"] not in old for t in tasks),
             "completed":sum(bool(t["done"]) and not old.get(t["id"],{}).get("done") for t in tasks),
             "documents":int(file is not None),
             "sessions":int(x.op=="focus")}
    # Do not count an explicit command and its equivalent outcome twice.
    if requested in ("focus","add","complete","upload"):
        usage.pop(requested)
    if requested=="agent":
        if u.state.get("pending"):
            usage["planPreview"]=1
        else:
            usage["agentFinished"]=1
        usage["language/"+u.state["lang"]] = 1
    if requested=="approve" and pending.get("op")=="schedule" and pending["command"]["op"]=="agent":
        usage["agentFinished"]=1
    save(u,usage)
    return view(u)


@app.post("/api/studio")
def studio_route(
    req: Request,
    source: str = Form(""),
    target: str = Form(""),
    file: UploadFile | None = File(None),
):
    from products import studio

    u = account(req)
    raw = None
    if file:
        provider_budget(u)
        if u.state["hub"].get("Content Studio", {}).get("job"):
            raise HTTPException(409, "Job running")
        raw = file.file.read(5000001)
        if (
            source == target
            or source not in languages
            or target not in languages
            or len(raw) > 5000000
            or raw[:4] != b"RIFF"
            or raw[8:12] != b"WAVE"
        ):
            raise HTTPException(422, "Select different languages and a WAV")
    audio = studio(u.state, raw, source, target)
    save(u,{"audio_translation":int(bool(file))})
    return dict(**view(u), audio=audio)


def speech_problem(state,provider):
    status=state["hub"].get(provider,{}).get("status")
    return {"Timeout":"timeout","429":"rate","Empty":"empty"}.get(status,"unavailable")


@app.post("/api/dictate")
def dictate(req: Request, file: UploadFile):
    u = account(req)
    provider_budget(u)
    raw = file.file.read(5000001)
    if len(raw) > 5000000 or not raw.startswith(b"RIFF") or raw[8:12] != b"WAVE":
        raise HTTPException(422, "Use WAV audio")
    import io, wave, struct
    try:
        with wave.open(io.BytesIO(raw)) as audio:
            frames = audio.getnframes()
            if audio.getsampwidth()!=2 or audio.getnchannels()!=1 or frames < audio.getframerate()//5:
                raise HTTPException(422, "Use mono PCM16 speech")
            samples = audio.readframes(frames)
            if len(samples)!=frames*2 or not any(samples):
                raise HTTPException(422, "No complete speech recording")
    except (EOFError, wave.Error, struct.error, OverflowError):
        raise HTTPException(422, "Invalid WAV recording")
    data = call(
        u.state,
        "Dictate",
        "v2/dictate",
        files={"file": ("note.wav", raw, "audio/wav")},
        data={
            "language_code": "auto",
            "style": json.dumps(
                {
                    "preset": "clean",
                    "rules": "Keep the original language. Organize responsibilities into short lines and preserve stated dates.",
                }
            ),
            "output_rules": "Extract only the requested tasks and deadlines, in the speaker's language. Do not add facts.",
        },
    )
    save(u,{"dictate":1})
    data = data or {}
    return dict(
        problem=None if data else speech_problem(u.state,"Dictate"),
        text=data.get("text", ""),
        lang=(data.get("language_code") or "").split("-")[0],
        notes=data.get("output") or "",
        degraded=bool(data.get("degraded")),
    )


@app.post("/api/listen")
def listen(req: Request, file: UploadFile):
    u = account(req)
    provider_budget(u)
    raw = file.file.read(5000001)
    if (not (file.content_type or "").startswith("audio/") or len(raw) > 5000000
            or raw[:4] != b"RIFF" or raw[8:12] != b"WAVE"):
        raise HTTPException(422, "Use short audio")
    r = call(
        u.state,
        "Saaras",
        "speech-to-text",
        data=dict(model="saaras:v4", mode="transcribe"),
        files=dict(file=("voice.wav", raw, "audio/wav")),
    )
    save(u,{"voice":1})
    return dict(
        problem=None if r else speech_problem(u.state,"Saaras"),
        text=(r or {}).get("transcript", ""),
        lang=((r or {}).get("language_code") or "").split("-")[0],
    )


@app.post("/api/check")
def check(req: Request, product: str = Form()):
    u = require_admin(req)
    d = u.state
    if availability() != "configured":
        return view(u)
    provider_budget(u)
    if product == "Prism":
        from products import decisions

        decisions(d, "Exam tomorrow", ["Practice"])
    elif product == "Token Factory":
        call(
            d,
            product,
            "v2/chat/completions",
            json=dict(
                model="gemma4",
                messages=[dict(role="user", content="Say OK")],
                max_tokens=32,
            ),
        )
    elif product == "105B":
        call(
            d,
            product,
            "v2/chat/completions",
            json=dict(
                model="sarvam-105b",
                messages=[dict(role="user", content="Say OK")],
                max_tokens=60,
                reasoning_effort=None,
            ),
        )
    elif product == "Embeddings":
        call(
            d,
            product,
            "v2/embeddings",
            json=dict(model="embeddinggemma-2", input=["study"]),
        )
    elif product == "Translate":
        call(
            d,
            product,
            "translate",
            json=dict(
                input="Study",
                source_language_code="en-IN",
                target_language_code="te-IN",
                model="sarvam-translate:v1",
            ),
        )
    elif product == "Bulbul":
        call(
            d,
            product,
            "text-to-speech",
            json=dict(
                text="Hello",
                model="bulbul:v4-flash",
                speaker="simran_en_customer",
                language_code="en-IN",
            ),
        )
    elif product == "Vision":
        from docx import Document

        doc = Document()
        doc.add_paragraph("Study")
        buf = io.BytesIO()
        doc.save(buf)
        vision(buf.getvalue(), "docx", d)
    else:
        raise HTTPException(422, "Unknown product")
    save(u)
    return view(u)


@app.get("/api/calendar")
def calendar(req: Request):
    cal = Calendar()
    cal.add("version", "2.0")
    cal.add("prodid", "-//KaryaFlow//IN")
    u=account(req)
    for t in u.state["tasks"]:
        e = Event()
        e.add("uid", t["id"] + "@karyaflow")
        e.add("summary", t["title"])
        e.add("dtstamp", now().astimezone(timezone.utc))
        for name in ("start", "end"):
            e.add("dt" + name, datetime.fromisoformat(t[name]).astimezone(timezone.utc))
        cal.add_component(e)
    with db.begin() as c:
        record(c,u.name,"calendar")
    return Response(
        cal.to_ical(),
        media_type="text/calendar",
        headers={"Content-Disposition": "attachment; filename=flow.ics"},
    )


def sweep():
    with db.connect() as c:
        rows = c.execute(
            select(users).where(users.c.state["auto"].as_boolean() == True)
        ).all()
    for u in rows:
        d = u.state
        if u.expiry and u.expiry<=time.time() and u.name.startswith(DEMO_PREFIX):
            continue
        if d.get("pending") or not any(
            not t["done"] and t["end"] < stamp() and t["delays"] < 3 for t in d["tasks"]
        ):
            continue
        if d["sessions"] and (
            d["sessions"][-1].get("paused")
            or d["sessions"][-1].get("ended", d["sessions"][-1]["end"]) > stamp()
        ):
            continue
        try:
            started = time.monotonic()
            result = workflow.invoke(
                dict(d=d, x=Command(op="reschedule", id="automatic", lang=d["lang"]))
            )
            d.update(result["d"])
            d["autoAt"] = stamp()
            audit(d, "reschedule", started, "ok", result["trace"], d["last"]["ids"])
            save(u)
        except HTTPException:
            continue


from products import install_bridge

install_bridge(app)
app.state.sweep = sweep
from deployment import DIST

if DIST.is_dir():
    app.mount("/", StaticFiles(directory=DIST, html=True))
