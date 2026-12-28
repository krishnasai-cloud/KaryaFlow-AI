import copy
import unittest
from execution_desk import apply, blockers, root_blockers, desk_view, remove_task, source_hash, DeskError

NOW = "2026-12-28T09:00:00+05:30"

def fixture():
    return {"tasks": [{"id": i, "title": t, "done": "", "priority": 2,
                        "end": "2026-12-28T10:00:00+05:30"}
                       for i,t in [("a","Collect data"),("b","Write report"),("c","Submit report")]],
            "docs": [{"name":"brief.txt","text":"Submit by 2026-12-29. Ask the reviewer. Ambiguous: 02/03/2027."}]}

class ExecutionDesk(unittest.TestCase):
    def setUp(self):
        self.s=fixture()

    def act(self, action, tid, **values):
        return apply(self.s, action, tid, values, NOW)

    def test_chain_and_ready(self):
        self.act("dependency","b",depends_on=["a"])
        self.act("dependency","c",depends_on=["b"])
        self.assertEqual(root_blockers(self.s,"c"),["a"])
        self.assertEqual(desk_view(self.s,NOW[:10])["blocked"],2)
        with self.assertRaises(DeskError):
            self.act("evidence","c",note="finished")
        self.act("evidence","a",note="CSV collected")
        self.assertEqual(root_blockers(self.s,"c"),["b"])
        self.act("evidence","b",note="Report written")
        self.act("evidence","c",note="Uploaded with consent")
        self.assertEqual(desk_view(self.s,NOW[:10])["blocked"],0)

    def test_cycle(self):
        self.act("dependency","b",depends_on=["a"])
        self.act("dependency","c",depends_on=["b"])
        with self.assertRaises(DeskError):
            self.act("dependency","a",depends_on=["c"])
        self.assertEqual(blockers(self.s,"a"),[])

    def test_cross_account_id(self):
        with self.assertRaises(DeskError):
            self.act("dependency","b",depends_on=["other-user-id"])

    def test_duplicate_dependencies(self):
        self.act("dependency","b",depends_on=["a","a"])
        self.assertEqual(blockers(self.s,"b"),["a"])

    def test_remove_dependency(self):
        self.act("dependency","b",depends_on=["a"])
        remove_task(self.s,"a")
        self.assertEqual(blockers(self.s,"b"),[])

    def test_followup(self):
        m=self.act("followup","a",owner="Reviewer",ask="Please confirm the figures.",check_on="2026-12-28")
        self.assertEqual(m["followup"]["delivery"],"not sent")
        self.assertIn("Reviewer",m["followup"]["draft"])
        self.assertEqual(desk_view(self.s,NOW[:10])["check_due"],1)
        self.act("resolve_followup","a",reply="Figures received")
        self.assertEqual(desk_view(self.s,NOW[:10])["check_due"],0)

    def test_invalid_check_date(self):
        for value in ["tomorrow","2026-12-27","2026-02-30"]:
            with self.subTest(value=value), self.assertRaises(DeskError):
                self.act("followup","a",owner="Reviewer",ask="Update?",check_on=value)

    def test_exact_quote(self):
        h=source_hash(self.s["docs"][0])
        self.act("source","a",document_hash=h,quote="Submit by 2026-12-29.")
        self.assertEqual(self.s["tasks"][0]["deadline"],"2026-12-29")
        self.assertEqual(self.s["execution"]["a"]["source"]["date_basis"],"explicit ISO date")

    def test_invented_quote(self):
        with self.assertRaises(DeskError):
            self.act("source","a",document_hash=source_hash(self.s["docs"][0]),quote="Invented date 2026-12-30")

    def test_wrong_document_hash(self):
        with self.assertRaises(DeskError):
            self.act("source","a",document_hash="wrong",quote="Submit by 2026-12-29.")

    def test_ambiguous_date_requires_confirmation(self):
        h=source_hash(self.s["docs"][0])
        with self.assertRaises(DeskError):
            self.act("source","a",document_hash=h,quote="Ambiguous: 02/03/2027.")
        self.act("source","a",document_hash=h,quote="Ambiguous: 02/03/2027.",date="2027-03-02",confirmed=True)
        self.assertEqual(self.s["execution"]["a"]["source"]["date_basis"],"user confirmed")

    def test_conflicting_date(self):
        with self.assertRaises(DeskError):
            self.act("source","a",document_hash=source_hash(self.s["docs"][0]),quote="Submit by 2026-12-29.",date="2026-12-30",confirmed=True)

    def test_no_deadline_after_schedule(self):
        self.s["docs"][0]["text"]="Submit by 2026-12-27"
        with self.assertRaises(DeskError):
            self.act("source","a",document_hash=source_hash(self.s["docs"][0]),quote=self.s["docs"][0]["text"])

    def test_receipt_is_user_confirmed(self):
        m=self.act("evidence","a",note="Saved the file")
        self.assertEqual(m["receipt"]["status"],"user-confirmed")
        self.assertEqual(self.s["tasks"][0]["done"],NOW)
        with self.assertRaises(DeskError):
            self.act("evidence","a",note="Duplicate")

    def test_empty_evidence(self):
        with self.assertRaises(DeskError):
            self.act("evidence","a",note=" ")
        self.assertFalse(self.s["tasks"][0]["done"])

    def test_unicode(self):
        m=self.act("followup","a",owner="రవి",ask="దయచేసి నిర్ధారించండి",check_on="2026-12-29")
        self.assertIn("దయచేసి నిర్ధారించండి",m["followup"]["draft"])

if __name__ == "__main__":
    unittest.main()
