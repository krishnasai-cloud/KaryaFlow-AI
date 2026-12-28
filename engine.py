from core import *
from copy import deepcopy
from functools import wraps
from execution_desk import DeskError, apply as desk_apply, desk_view, require_ready, remove_task, source_hash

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
        if op == "add" and d["docs"]:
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


graph = StateGraph(State)
prev = START
for node in (
    supervisor,
    document,
    detect,
    planning,
    schedule,
    execute,
    evaluate,
    remember,
):
    graph.add_node(node.__name__, track(node))
    graph.add_edge(prev, node.__name__)
    prev = node.__name__
graph.add_edge(prev, END)
workflow = graph.compile()


def view(u):
    d = u.state
    return dict(
        **{k: v for k, v in d.items() if k not in ("docs", "applied", "hub", "_undo")},
        undoId=d["_undo"]["id"] if d.get("_undo") and d["_undo"]["after"]==schedule_version(d) else None,
        name=u.name,
        analysis=stats(d),
        admin=is_admin(u.name),
        studioPending=bool(d["hub"].get("Content Studio",{}).get("job")),
        **(dict(provider=availability(),hub=d["hub"]) if is_admin(u.name) else {}),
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
        if x.op in ("edit", "reschedule"):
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
        usage["language/"+u.state["lang"]] = 1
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
    except (EOFError, wave.Error, struct.error):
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
