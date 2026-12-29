"""Pure, deterministic execution controls; no provider calls or external sends."""
from datetime import date
import hashlib
import re

MAX_TEXT = 1000


class DeskError(ValueError):
    pass


def _index(state):
    return {t["id"]: t for t in state["tasks"]}


def _meta(state):
    return state.setdefault("execution", {})


def _text(value, limit=MAX_TEXT):
    if not isinstance(value, str) or len(value.strip()) > limit:
        raise DeskError("Check text length")
    return value.strip()


def blockers(state, task_id):
    tasks = _index(state)
    return [i for i in state.get("execution", {}).get(task_id, {}).get("depends_on", [])
            if i in tasks and not tasks[i].get("done")]


def root_blockers(state, task_id):
    """Return the unfinished leaf blockers, not every intermediate dependency."""
    roots, visited = set(), set()
    stack = list(blockers(state, task_id))
    while stack:
        i = stack.pop()
        if i in visited:
            continue
        visited.add(i)
        children = blockers(state, i)
        if children:
            stack.extend(children)
        else:
            roots.add(i)
    return sorted(roots)


def require_ready(state, task_id):
    if blockers(state, task_id):
        raise DeskError("Complete prerequisites first")


def remove_task(state, task_id):
    m = _meta(state)
    m.pop(task_id, None)
    for item in m.values():
        item["depends_on"] = [i for i in item.get("depends_on", []) if i != task_id]


def _dates(quote):
    # Only explicitly ISO dates can be automatically resolved. A human may confirm
    # a date in any language or format; ambiguous numeric dates are never guessed.
    dates = set()
    for token in re.findall(r"(?<![0-9])\d{4}-\d{2}-\d{2}(?![0-9])", quote):
        try:
            dates.add(date.fromisoformat(token).isoformat())
        except ValueError:
            continue
    return sorted(dates)


def source_hash(doc):
    return hashlib.sha256((doc["name"] + "\0" + doc["text"]).encode("utf-8")).hexdigest()


def desk_view(state, today):
    tasks = _index(state)
    data = state.get("execution", {})
    rows = []
    for tid, task in tasks.items():
        if task.get("done"):
            continue
        m = data.get(tid, {})
        roots = root_blockers(state, tid)
        follow = m.get("followup", {})
        rows.append(dict(id=tid, title=task["title"], blocked=bool(roots),
                         root_ids=roots, roots=[tasks[i]["title"] for i in roots],
                         depends_on=m.get("depends_on", []), deadline=m.get("source", {}).get("date") or task.get("deadline"),
                         check_due=bool(follow.get("check_on") and follow["check_on"] <= today and not follow.get("resolved"))))
    rows.sort(key=lambda r: (r["blocked"], not r["check_due"], r["deadline"] or "9999-12-31", -tasks[r["id"]].get("priority", 1), r["id"]))
    return dict(rows=rows, ready=sum(not r["blocked"] for r in rows),
                blocked=sum(r["blocked"] for r in rows), check_due=sum(r["check_due"] for r in rows))


def apply(state, action, task_id, values, timestamp):
    """Mutates only caller-owned account state. Callers must commit atomically."""
    tasks = _index(state)
    task = tasks.get(task_id)
    if not task:
        raise DeskError("Task not found")
    existing = state.get("execution", {}).get(task_id, {})
    if task.get("done"):
        raise DeskError("Task already completed")
    m = dict(existing)
    if action == "dependency":
        ids = values.get("depends_on", [])
        if not isinstance(ids, list) or len(ids) > 20 or any(not isinstance(i, str) or i not in tasks or i == task_id for i in ids):
            raise DeskError("Select valid prerequisites")
        ids = list(dict.fromkeys(ids))
        # Validate the proposed graph (including already-completed nodes).
        stack, visited = list(ids), set()
        while stack:
            i = stack.pop()
            if i == task_id:
                raise DeskError("Dependency would create a cycle")
            if i not in visited:
                visited.add(i)
                stack.extend(state.get("execution", {}).get(i, {}).get("depends_on", []))
        m["depends_on"] = ids
    elif action == "followup":
        owner = _text(values.get("owner", ""), 120)
        check = _text(values.get("check_on", ""), 10)
        if not owner:
            raise DeskError("Enter the person or team")
        try:
            check = date.fromisoformat(check).isoformat()
        except ValueError:
            raise DeskError("Choose a valid check-in date")
        if check < timestamp[:10]:
            raise DeskError("Check-in date cannot be in the past")
        ask = _text(values.get("ask", ""), 500)
        if not ask:
            raise DeskError("Enter what you need from them")
        # Store an explicit, non-sending deliverable; no invented promise or contact.
        draft = f"Hi {owner},\n\nCould you confirm an update on {task['title']}?\n{ask}\n\nCould we check in by {check}?\n\nThank you."
        m["followup"] = dict(owner=owner, ask=ask, check_on=check, draft=draft,
                             prepared_at=timestamp, resolved=False, delivery="not sent")
    elif action == "resolve_followup":
        if not m.get("followup"):
            raise DeskError("No follow-up")
        reply = _text(values.get("reply", ""))
        if not reply:
            raise DeskError("Enter the reply or resolution")
        m["followup"] = dict(m["followup"], resolved=True, reply=reply, resolved_at=timestamp)
    elif action == "source":
        # Quote must be from an actual document in this account.
        key = values.get("document_hash", "")
        doc = next((d for d in state.get("docs", []) if source_hash(d) == key), None)
        quote = _text(values.get("quote", ""), 500)
        if not doc or not quote or quote not in doc["text"]:
            raise DeskError("Select an exact quote from an uploaded document")
        dates = _dates(quote)
        chosen = _text(values.get("date", ""), 10)
        if chosen:
            try:
                chosen = date.fromisoformat(chosen).isoformat()
            except ValueError:
                raise DeskError("Invalid deadline")
            if values.get("confirmed") is not True:
                raise DeskError("Confirm the deadline manually")
            if dates and chosen not in dates:
                raise DeskError("Selected date conflicts with explicit dates in source")
        elif len(dates) == 1:
            chosen = dates[0]
        else:
            raise DeskError("Date unclear; confirm a deadline instead of guessing")
        # Align with existing scheduler's day-level deadline; reject conflicts.
        if task.get("deadline") and task["deadline"] < chosen:
            raise DeskError("The existing deadline is earlier; keep it or create a separate task")
        if task["end"][:10] > chosen or (task.get("deadline_time") and task["end"][:16] > chosen + "T" + task["deadline_time"]):
            raise DeskError("Current task ends after this deadline; move its schedule first")
        m["source"] = dict(document=doc["name"], document_hash=key, quote=quote, date=chosen,
                           date_basis="explicit ISO date" if chosen in dates else "user confirmed",
                           linked_at=timestamp)
        task["deadline"] = chosen
        # Preserve any pre-existing cutoff; do not silently discard a time constraint.
    elif action == "evidence":
        require_ready(state, task_id)
        note = _text(values.get("note", ""))
        if not note:
            raise DeskError("Provide a completion note or deliverable")
        m["receipt"] = dict(note=note, at=timestamp, status="user-confirmed",
                            task=task["title"], source=m.get("source"),
                            dependency_ids=list(m.get("depends_on", [])))
        task["done"] = timestamp
        task["active"] = False
    else:
        raise DeskError("Unknown execution action")
    _meta(state)[task_id] = m
    return m


def evidence_lines(doc):
    # Return literal excerpts, never inferred identities or resolved relative dates.
    rows = []
    for line in doc["text"].splitlines():
        line = line.strip()
        if not line or len(line)>500:
            continue
        label = re.match(r"^(from|sender|recipient|to|subject|purpose|విషయం|विषय)\s*[:：]",line,re.I)
        dates = _dates(line)
        action = re.search(r"\b(submit|due|deadline|deliver|pay|send|must|apply|upload)\b|సమర్పించ|జమ చేయ|अंतिम|जमा",line,re.I)
        if label or action or dates:
            rows.append(dict(quote=line, dates=dates, action=bool(action and not label)))
        if len(rows)>=24:
            break
    return rows
