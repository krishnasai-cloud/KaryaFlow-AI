import os, tempfile, unittest

tmp = tempfile.TemporaryDirectory()
os.environ["DATABASE_URL"] = "sqlite:///" + tmp.name + "/tests.db"
os.environ["SARVAM_API_KEY"] = ""
from engine import *
from fastapi.testclient import TestClient


class Flow(unittest.TestCase):
    def setUp(self):
        limits.clear()  # Isolate each TestClient case from prior IP quotas.
        self.c = TestClient(app, headers={"x-flow": "1"})
        self.login()

    def login(self):
        r = self.c.post(
            "/api/auth",
            json=dict(
                name=secrets.token_hex(7), password=secrets.token_hex(10), register=True
            ),
        )
        self.assertEqual(r.status_code, 200, r.text)

    def act(self, op, **kw):
        r = self.c.post("/api/run", data=dict(payload=json.dumps(dict(op=op, **kw))))
        self.assertEqual(r.status_code, 200, r.text)
        return r.json()

    def test_execution_dependency_receipt(self):
        a = self.act("add", text="Collect figures")["tasks"][-1]["id"]
        b = self.act("add", text="Send report")["tasks"][-1]["id"]
        def desk(action, task_id, **values):
            return self.c.post("/api/execution", json=dict(action=action, task_id=task_id, values=values))
        r = desk("dependency", b, depends_on=[a])
        self.assertEqual(r.status_code, 200, r.text)
        self.assertEqual(r.json()["desk"]["blocked"], 1)
        self.assertEqual(desk("dependency", a, depends_on=[b]).status_code, 422)
        self.assertEqual(self.c.post("/api/run", data={"payload":json.dumps({"op":"complete","id":b})}).status_code, 409)
        self.assertEqual(desk("evidence", a, note="Figures collected").status_code, 200)
        self.assertEqual(desk("evidence", b, note="Report uploaded").status_code, 200)
        d = self.c.get("/api/state").json()
        self.assertEqual(d["execution"][b]["receipt"]["status"], "user-confirmed")
        self.login()
        self.assertEqual(desk("evidence", b, note="Other account").status_code, 422)

    def test_execution_document_source_and_followup(self):
        task = self.act("add", text="Finish notice")["tasks"][-1]
        due = (now().date()+timedelta(days=3)).isoformat()
        quote = "Submit by " + due
        d = self.c.post("/api/run", data={"payload":json.dumps({"op":"upload"})}, files={"file":("notice.txt",quote.encode())}).json()
        doc = d["docs"][-1]
        def desk(action, **values):
            return self.c.post("/api/execution",json={"action":action,"task_id":task["id"],"values":values})
        self.assertEqual(desk("source",document_hash=doc["desk_hash"],quote="invented").status_code,422)
        r=desk("source",document_hash=doc["desk_hash"],quote=quote)
        self.assertEqual(r.status_code,200,r.text)
        self.assertEqual(r.json()["execution"][task["id"]]["source"]["date"],due)
        r=desk("followup",owner="Reviewer",ask="Please confirm.",check_on=due)
        self.assertEqual(r.status_code,200,r.text)
        self.assertEqual(r.json()["execution"][task["id"]]["followup"]["delivery"],"not sent")

    def test_hindi_and_telugu_syllabus(self):
        for lang, goal, topic in [
            ("hi", "कल मेरी परीक्षा है। पढ़ाई की योजना बनाओ।", "गणित"),
            ("te", "రేపు పరీక్ష ఉంది. ప్లాన్ తయారు చేయి.", "గణితం"),
        ]:
            with self.subTest(lang=lang):
                r = self.c.post("/api/run",
                    data={"payload":json.dumps(dict(op="agent",lang=lang,text=goal))},
                    files={"file":("topics.txt", (topic + "\n" + topic).encode())})
                self.assertEqual(r.status_code, 200, r.text)
                d = r.json()
                tasks = [t for t in d["tasks"] if t["id"] in d["last"]["ids"]]
                self.assertIn(topic, tasks[0]["title"])
                self.assertEqual(tasks[0]["priority"], 3)
                self.assertEqual(len({t["title"] for t in tasks}), len(tasks))
                self.assertEqual(tasks[0]["deadline"], (now().date()+timedelta(days=1)).isoformat())
                self.assertEqual(d["last"]["recommended_minutes"], 10)
                self.assertFalse(any(t["done"] for t in tasks))
        d = self.act("focus", minutes=10, lang="te")
        self.assertTrue(d["sessions"])
        self.assertFalse(any(t["done"] for t in d["tasks"]))

    def test_isolated_uploads(self):
        self.act("add", text="Private")
        for files in (None, {"file": ("empty.txt", b"")}, {"file": ("wrong.png", b"text")}):
            r = self.c.post("/api/run",data={"payload":json.dumps(dict(op="upload"))},files=files)
            self.assertEqual(r.status_code,422)
        self.login()
        self.assertFalse(self.c.get("/api/state").json()["tasks"])

    def test_usage_and_audio(self):
        from unittest.mock import patch
        from types import SimpleNamespace
        with patch("core.HOSTED", True):
            owner = SimpleNamespace(name="one")
            for _ in range(60):
                provider_budget(owner)
            with self.assertRaises(HTTPException) as exc:
                provider_budget(owner)
            self.assertEqual(exc.exception.status_code, 429)
            provider_budget(SimpleNamespace(name="two"))
        self.assertEqual(self.c.get("/api/state").headers["cache-control"], "no-store")
        bad = self.c.post("/api/listen", files={"file": ("x.wav", b"bad", "audio/wav")})
        self.assertEqual(bad.status_code, 422)

    def test_voice_bridge(self):
        self.check_connector("voice", "KARYA_VOICE")

    def test_cowork_bridge(self):
        self.check_connector("cowork", "KARYA_COWORK")

    def check_connector(self, source, prefix):
        from unittest.mock import patch

        token = secrets.token_urlsafe(32)
        path = "/api/bridge/" + source
        auth = {"Authorization": "Bearer " + token}
        with patch.dict(
            os.environ,
            {
                prefix + "_TOKEN": token,
                prefix + "_USER": self.c.get("/api/state").json()["name"],
            },
        ):
            self.assertEqual(
                self.c.post(path, json={"action": "review"}).status_code, 403
            )
            self.assertEqual(
                self.c.post(
                    path, json={"action": "task", "goal": "Read"}, headers=auth
                ).status_code,
                200,
            )
            self.assertEqual(
                self.c.post(
                    path, json={"action": "task", "goal": "Read"}, headers=auth
                ).status_code,
                409,
            )
            d = self.c.get("/api/state").json()
            self.assertFalse(d["tasks"])
            d = self.act("approve", id=d["pending"]["nonce"])
            self.assertEqual(len(d["tasks"]), 1)
            self.assertEqual(
                self.c.post(path, json={"action": "review"}, headers=auth).json()[
                    "pending"
                ][0]["title"],
                "Read",
            )

    def test_duplicate(self):
        for _ in range(2):
            r = self.c.post(
                "/api/run",
                headers={"x-request-id": "same"},
                data={"payload": json.dumps(dict(op="add", text="Once"))},
            )
            self.assertEqual(r.status_code, 200)
        self.assertEqual(len(r.json()["tasks"]), 1)

    def test_extended(self):
        t = self.act("add", text="Research")["tasks"][0]
        d = self.act("add", text="Outline", parent=t["id"])
        self.assertEqual(d["tasks"][1]["parent"], t["id"])
        self.assertTrue(
            self.act("progress", id=t["id"], custom=True)["tasks"][0]["active"]
        )
        self.act("focus", id=t["id"], custom=True, minutes=32)
        self.assertTrue(self.act("pause")["sessions"][-1]["paused"])
        self.assertNotIn("paused", self.act("resume")["sessions"][-1])
        self.assertTrue(self.act("stop")["sessions"][-1]["ended"])
        d = self.act("removeGoal", id="0")
        self.assertEqual(len(d["history"]), 2)
        d = self.act("approve", id=d["pending"]["nonce"])
        self.assertEqual(len(d["history"]), 1)
        self.assertTrue(d["events"][-1]["ms"] >= 0)
        self.assertNotIn("hub", d)
        self.assertNotIn("provider", d)

    def test_doc_actions(self):
        r = self.c.post(
            "/api/run",
            data=dict(payload=json.dumps(dict(op="upload"))),
            files={"file": ("course.txt", b"Algebra\nSubmit by 15/01/2027")},
        )
        self.assertEqual(r.status_code, 200)
        for intent in ("summary", "deadlines", "actions", "question"):
            d = self.act("agent", text="Submit", intent=intent)
            self.assertIn("Submit", d["last"]["reply"])
            self.assertFalse(d["tasks"])
        self.assertTrue(self.act("agent", text="Plan", intent="study")["tasks"])
        self.login()
        d = self.c.get("/api/state").json()
        self.assertEqual((d["docs"], d.get("events", [])), ([], []))

    def test_reviewed_source(self):
        due=(now().date()+timedelta(days=3)).isoformat()
        quote="Submit report by "+due
        r=self.c.post("/api/run",data={"payload":json.dumps({"op":"upload"})},
            files={"file":("notice.txt",("From: College\n"+quote).encode())}).json()
        self.assertEqual(r["evidence"][1]["dates"],[due])
        args=dict(text="Send report",quote=quote,document_key=r["docs"][-1]["desk_hash"])
        forged=dict(op="add",confirmed_due="2035-12-31",**args)
        self.assertEqual(self.c.post("/api/run",data={"payload":json.dumps(forged)}).status_code,422)
        d=self.act("add",confirmed_due=due,**args)
        self.assertFalse(d["tasks"])
        saved=self.act("approve",id=d["pending"]["nonce"])
        t=saved["tasks"][0]
        self.assertEqual(t["deadline"],due)
        self.assertEqual(saved["execution"][t["id"]]["source"]["quote"],quote)
        self.assertNotIn(t["id"],self.act("undo",id=saved["undoId"])["execution"])

    def test_mixed_document_approval_to_followup(self):
        for lang,goal,topic,keyword in [
            ("te","రేపు exam ఉంది, శుక్రవారం interview ఉంది.","గణితం","ఇంటర్వ్యూ"),
            ("hi","कल exam है, शुक्रवार को interview है।","गणित","इंटरव्यू"),
            ("en","Exam tomorrow, interview Friday.","Algebra","interview")
        ]:
            with self.subTest(lang=lang):
                resp=self.c.post("/api/run",data={"payload":json.dumps(dict(op="agent",text=goal,lang=lang,review_plan=True))},
                    files={"file":("syllabus.txt",topic.encode())})
                self.assertEqual(resp.status_code,200)
                proposal=resp.json()["pending"]
                d=self.act("approve",id=proposal["nonce"])
                slots=[t for t in d["tasks"] if t["id"] in d["last"]["ids"]]
                self.assertEqual(slots,proposal["slots"])
                self.assertEqual(date.fromisoformat(next(t["deadline"] for t in slots if keyword in t["title"])).weekday(),4)
                study_task=next(t for t in slots if topic in t["title"])
                self.assertEqual(study_task["deadline"],(now().date()+timedelta(days=1)).isoformat())
                tid=study_task["id"]
                check=self.c.post("/api/execution",json=dict(action="followup",task_id=tid,
                    values=dict(owner="Tutor",ask="Check practice",check_on=now().date().isoformat())))
                self.assertEqual(check.status_code,200)
                self.assertEqual(check.json()["execution"][tid]["followup"]["delivery"],"not sent")
                result=self.act("complete",id=tid)
                self.assertTrue(next(t for t in result["tasks"] if t["id"]==tid)["done"])

    def test_speech_timeout_classification(self):
        from unittest.mock import patch
        d={"lang":"te","hub":{}}
        with patch("core.availability",return_value="configured"), patch.dict(os.environ,{"SARVAM_API_KEY":secrets.token_hex(8)}), patch("core.httpx.post",side_effect=httpx.ConnectTimeout("offline")):
            self.assertIsNone(call(d,"Saaras","speech-to-text"))
        self.assertEqual(speech_problem(d,"Saaras"),"timeout")
        self.assertEqual(d["hub"]["Saaras"]["success"],0)

    def test_passwordless_isolation(self):
        normal=self.act("add",text="Private ordinary item")
        self.assertEqual(self.c.post("/api/demo/login").status_code,409)
        self.assertEqual(TestClient(app).post("/api/demo/login").status_code,403)
        first,second=[TestClient(app,headers={"x-flow":"1"}) for _ in range(2)]
        for visitor in (first,second):
            r=visitor.post("/api/demo/login")
            self.assertEqual(r.status_code,200)
            self.assertIn("httponly",r.headers["set-cookie"].lower())
            state=visitor.get("/api/state").json()
            self.assertTrue(state["temporaryDemo"])
            self.assertFalse(state["admin"])
            self.assertNotIn("_demo_id",state)
            self.assertNotIn("Private ordinary item",str(state))
            self.assertEqual(visitor.get("/api/admin").status_code,403)
            self.assertEqual(visitor.post("/api/check",data={"product":"105B"}).status_code,403)
        independent=second.get("/api/state").json()["tasks"]
        added=first.post("/api/run",data={"payload":json.dumps(dict(op="add",text="Guest only"))}).json()
        self.assertEqual(len(added["tasks"]),7)
        self.assertEqual(first.post("/api/demo/reset").status_code,200)
        self.assertEqual(second.get("/api/state").json()["tasks"],independent)
        self.assertEqual(self.c.get("/api/state").json()["tasks"],normal["tasks"])
        token=first.cookies["flow"]
        self.assertEqual(first.post("/api/logout").status_code,200)
        self.assertEqual(first.get("/api/state",headers={"cookie":"flow="+token}).status_code,401)
        self.assertEqual(second.get("/api/state").status_code,200)

    def test_temporary_limits_and_expiry(self):
        guest=TestClient(app,headers={"x-flow":"1"})
        self.assertEqual(guest.post("/api/demo/login").status_code,200)
        lookup=users.c.token==digest(guest.cookies["flow"])
        with db.connect() as c:
            state=c.scalar(select(users.c.state).where(lookup))
        for _ in range(24):
            demo_provider(state)
        self.assertEqual(guest.post("/api/demo/reset").status_code,200)
        with db.begin() as c:
            state=c.scalar(select(users.c.state).where(lookup))
            c.execute(users.update().where(lookup).values(expiry=1))
        with self.assertRaises(HTTPException) as exc:
            demo_provider(state)
        self.assertEqual(exc.exception.status_code,429)
        self.assertEqual(guest.get("/api/state").status_code,401)
        purge_metrics()
        with db.connect() as c:
            self.assertIsNone(c.scalar(select(users.c.name).where(lookup)))

    def test_scoped_judge(self):
        self.assertEqual(self.c.post("/api/demo/reset").status_code,403)
        original=self.c.get("/api/state").json()
        name=secrets.token_hex(8)
        password=secrets.token_urlsafe(20)
        with db.begin() as c:
            c.execute(users.insert().values(name=name,password=ph.hash(password),version=0,state=judge_workspace()))
        demo=TestClient(app,headers={"x-flow":"1"})
        def signin(client):
            self.assertEqual(client.post("/api/auth",json=dict(name=name,password=password)).status_code,200)
        signin(demo)
        d=demo.get("/api/state").json()
        self.assertFalse(d["admin"])
        self.assertEqual(demo.get("/api/admin").status_code,403)
        self.assertEqual(len(d["tasks"]),6)
        self.assertEqual(d["analysis"]["late"],1)
        self.assertEqual(d["desk"]["check_due"],1)
        self.assertEqual(demo.post("/api/run",data={"payload":json.dumps(dict(op="agent",text="Plan my day"))}).json()["pending"]["op"],"schedule")
        self.assertNotIn("pending",demo.post("/api/demo/reset").json())
        signin(TestClient(app,headers={"x-flow":"1"}))
        self.assertEqual(demo.get("/api/state").status_code,401)
        self.assertEqual(self.c.get("/api/state").json()["tasks"],original["tasks"])

    def test_preferences(self):
        d=self.act("preferences",preferences=dict(start=8,end=18,focus=18,interval=60))
        self.assertEqual(d["analysis"]["minutes"],18)
        task=self.act("add",text="Reading")["tasks"][0]
        self.assertTrue(8<=datetime.fromisoformat(task["start"]).hour<18)
        self.assertNotIn("preferences",self.act("preferences"))

    def test_student_three_deadlines(self):
        self.c=TestClient(app,headers={"x-flow":"1"})
        self.assertEqual(self.c.post("/api/demo/login").status_code,200)
        before=self.c.get("/api/state").json()
        preview=self.act("agent",text="I have an assignment tomorrow, an examination in two days and an interview next week.")
        self.assertEqual(preview["tasks"],before["tasks"])
        proposal=preview["pending"]
        self.assertEqual(proposal["method"],"Local rules")
        slots=proposal["slots"]
        self.assertEqual(len(slots),6)
        for item,days in zip(slots,[1,1,2,2,None,None]):
            self.assertEqual(item["deadline"],(now().date()+timedelta(days=days)).isoformat() if days else None)
            self.assertEqual(item["priority"],3 if days else 2)
        self.assertIn("interview",slots[-1]["title"])
        self.assertIn("examination",slots[2]["title"])
        saved=self.act("approve",id=proposal["nonce"])
        self.assertEqual(saved["last"]["ids"],[t["id"] for t in slots])
        self.assertEqual(self.c.get("/api/state").json()["tasks"][-6:],slots)
        self.assertEqual(self.act("undo",id=saved["undoId"])["tasks"],before["tasks"])
        recovery=self.act("reschedule")["pending"]
        moved=self.act("approve",id=recovery["nonce"])
        self.assertLess(moved["analysis"]["late"],before["analysis"]["late"])
        done=self.act("complete",id=recovery["slots"][0]["id"])
        self.assertEqual(done["analysis"]["completed"],before["analysis"]["completed"]+1)

    def test_schedule_checkpoint(self):
        goal="Prepare for an interview tomorrow and finish my assignment on Friday."
        d=self.act("agent",text=goal,review_plan=True)
        self.assertFalse(d["tasks"])
        self.assertFalse(d["last"]["ids"])
        pending=self.c.get("/api/state").json()["pending"]
        self.assertEqual(pending["op"],"schedule")
        replay={"payload":json.dumps(dict(op="approve",id=pending["nonce"]))}
        self.assertEqual(self.c.post("/api/run",data={"payload":json.dumps(dict(op="approve",id="wrong"))}).status_code,409)
        result=self.act("approve",id=pending["nonce"])
        self.assertEqual(result["tasks"],pending["slots"])
        self.assertEqual(len(result["last"]["ids"]),len(pending["slots"]))
        self.assertEqual(self.c.post("/api/run",data=replay).status_code,409)
        self.assertFalse(self.act("undo",id=result["undoId"])["tasks"])
        self.act("agent",text=goal,review_plan=True)
        self.assertFalse(self.act("cancel")["tasks"])

    def test_github_reminder(self):
        tasks=self.act("agent",text="Complete my assignment by tomorrow, prepare for my interview on Friday, and remind me to update GitHub.")["tasks"]
        self.assertEqual(len(tasks),5)
        self.assertFalse(next(t for t in tasks if "GitHub" in t["title"]).get("deadline"))

    def test_independent_goals(self):
        goal = "I have an interview tomorrow, an assignment due Friday, and I need to email my professor."
        d = self.act("agent", text=goal)
        self.assertIn("Dear Professor", d["last"]["reply"])
        tasks = d["tasks"]
        self.assertEqual(len(tasks), 5)
        self.assertFalse(any(t["done"] for t in tasks))
        self.assertTrue(all(a["end"] <= b["start"] for a,b in zip(tasks,tasks[1:])))
        self.assertEqual(next(t["deadline"] for t in tasks if "interview" in t["title"]), (now().date()+timedelta(days=1)).isoformat())
        self.assertEqual(date.fromisoformat(next(t["deadline"] for t in tasks if "assignment" in t["title"])).weekday(),4)

    def test_action_review(self):
        r = self.c.post("/api/run", data={"payload":json.dumps(dict(op="agent",text="Analyze this document and extract actionable tasks."))},
                        files={"file":("brief.txt", b"Submit draft by Friday")})
        d = r.json()
        self.assertEqual(d["last"]["intent"], "actions")
        self.assertFalse(d["tasks"])
        saved = self.act("add",text=d["last"]["reply"])
        task = saved["tasks"][0]
        self.assertEqual(task["title"],"Submit draft by Friday")
        source = saved["execution"][task["id"]]["source"]
        self.assertEqual(source["quote"],task["title"])
        self.assertIsNone(source["date"])

    def test_unrelated_memory(self):
        from products import recall
        self.act("add",text="Call dentist")
        d = self.c.get("/api/state").json()
        self.assertFalse(recall(d,"Prepare interview"))
        self.assertEqual(self.act("agent", text="Draft an email about my interview")["tasks"], d["tasks"])

    def test_general_goals(self):
        for goal in ["Plan my productive day.", "Help me prepare for a job interview tomorrow.", "Organize my assignment and email draft."]:
            d = self.act("agent", text=goal)
            self.assertTrue(d["last"]["ids"])
        self.assertIn("Draft", d["last"]["reply"])
        self.act("language", lang="hi")
        self.assertEqual(self.act("add", text="పని")["lang"], "hi")
        self.assertEqual(self.act("agent", text="exam · రేపు పరీక్ష", lang="en")["lang"], "en")

    def test_metric_expiry(self):
        with db.begin() as c:
            c.execute(metrics.insert().values(owner="test",kind="expired",amount=1,at=(now()-timedelta(days=31)).isoformat()))
        purge_metrics()
        with db.connect() as c:
            self.assertIsNone(c.scalar(select(metrics.c.kind).where(metrics.c.kind=="expired")))

    def test_silent_dictate(self):
        import io,wave
        buf=io.BytesIO()
        with wave.open(buf,"wb") as audio:
            audio.setparams((1,2,16000,0,"NONE","NONE"))
            audio.writeframes(bytes(32000))
        self.assertEqual(self.c.post("/api/dictate",files={"file":("test.wav",buf.getvalue(),"audio/wav")}).status_code,422)

    def test_risk_postponement(self):
        state=self.act("add",text="Practice")
        baseline=stats(state)["risk"]
        state["tasks"][0]["delays"]+=1
        self.assertEqual(stats(state)["risk"],baseline+10)

    def test_verified_undo(self):
        original = self.act("add", text="Study")["tasks"]
        changed = self.act("edit", id=original[0]["id"], text="Practice")
        self.assertNotIn("_undo", changed)
        nonce = self.c.get("/api/state").json()["undoId"]
        self.assertTrue(nonce)
        self.assertEqual(self.act("undo", id=nonce)["tasks"], original)
        payload = {"payload":json.dumps(dict(op="undo",id=nonce))}
        self.assertEqual(self.c.post("/api/run", data=payload).status_code,409)

    def test_admin_scope(self):
        from unittest.mock import patch
        d=self.c.get("/api/state").json()
        self.assertFalse(d["admin"])
        self.assertEqual(self.c.get("/api/admin").status_code,403)
        self.assertEqual(self.c.post("/api/check",data={"product":"105B"}).status_code,403)
        self.assertEqual(TestClient(app).get("/api/admin").status_code,401)
        self.act("add",text="PRIVATE_TASK_779")
        self.c.get("/api/calendar")
        with patch.dict(os.environ,{"KARYA_ADMIN_USERS":d["name"].upper()+",Reserved"}):
            self.assertEqual(self.c.post("/api/auth",json=dict(name="RESERVED",password=secrets.token_hex(12),register=True)).status_code,409)
            r=self.c.get("/api/admin")
            self.assertEqual(r.status_code,200)
            self.assertNotIn("PRIVATE_TASK_779",r.text)
            self.assertNotIn("password",r.text)
            row=next(a for a in r.json()["rows"] if a["account"]==d["name"])
            self.assertEqual(len(self.c.get("/api/admin?days=7").json()["daily"]),7)
            self.assertEqual(row["role"], "Admin")
            self.assertGreaterEqual(r.json()["newToday"], 1)
            self.assertTrue(row["login"])
            self.assertEqual(row["counts"]["created"],1)
            self.assertEqual(row["counts"]["calendar"],1)
            self.assertIn("hub",self.c.get("/api/state").json())
        self.assertEqual(self.c.get("/api/admin").status_code,403)

    def test_languages(self):
        for lang, row in study.items():
            with self.subTest(lang=lang):
                d = self.act("agent", text=row.split("|")[0], lang=lang)
                self.assertEqual(len(d["last"]["ids"]), 3)
                self.assertEqual(d["lang"], lang)

    def test_workflow(self):
        self.assertEqual(TestClient(app).get("/api/state").status_code, 401)
        r = self.c.post(
            "/api/run",
            data=dict(
                payload=json.dumps(
                    dict(
                        op="agent",
                        text="నాకు రేపు పరీక్ష ఉంది. ఇంకా చదవడం మొదలు పెట్టలేదు. నాకు ఒక ప్లాన్ తయారు చేయి.",
                    )
                )
            ),
            files={"file": ("course.txt", b"Algebra\nGeometry")},
        )
        d = r.json()
        self.assertIn("Algebra", d["tasks"][0]["title"])
        self.assertEqual(len(d["last"]["trace"]), 8)
        self.assertGreaterEqual(d["analysis"]["risk"], 30)
        self.assertEqual(len(d["history"]), 1)
        self.assertIn("BEGIN:VEVENT", self.c.get("/api/calendar").text)
        t = d["tasks"][0]["id"]
        self.assertTrue(self.act("focus", id=t)["sessions"])
        self.assertEqual(self.act("stop")["analysis"]["completed"], 0)
        self.assertEqual(self.act("complete", id=t)["analysis"]["completed"], 1)
        self.login()
        self.assertFalse(self.c.get("/api/state").json()["tasks"])

    def test_documents(self):
        from docx import Document

        doc = Document()
        doc.add_paragraph("Submit by 15/01/2027")
        buf = io.BytesIO()
        doc.save(buf)
        payload = dict(payload=json.dumps(dict(op="agent", text="extract deadlines")))
        r = self.c.post(
            "/api/run", data=payload, files={"file": ("work.docx", buf.getvalue())}
        )
        self.assertIn("15/01/2027", r.json()["last"]["reply"])
        for name in ["bad.pdf", "bad.exe"]:
            self.assertEqual(
                self.c.post(
                    "/api/run", data=payload, files={"file": (name, b"invalid")}
                ).status_code,
                422,
            )

    def test_background(self):
        self.act("add", text="Finish", start="2021-01-01T11:00")
        sweep()
        self.assertEqual(self.c.get("/api/state").json()["analysis"]["late"], 1)
        self.act("auto")
        sweep()
        d = self.c.get("/api/state").json()
        self.assertEqual(d["analysis"]["late"], 0)
        self.assertEqual(d["analysis"]["delays"], 1)
        self.assertFalse(d["tasks"][0]["done"])

    def test_tools(self):
        t = self.act("add", text="Read", start="2020-01-01T08:30")["tasks"][0]["id"]
        self.assertEqual(self.act("reschedule")["analysis"]["delays"], 1)
        self.assertEqual(
            self.act("edit", text="Write", id=t)["tasks"][0]["title"], "Write"
        )
        d = self.act("delete", id=t)
        self.assertTrue(d["tasks"])
        self.assertFalse(self.act("approve", id=d["pending"]["nonce"])["tasks"])


def tearDownModule():
    db.dispose()
    tmp.cleanup()
