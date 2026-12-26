import json
import unittest
from datetime import datetime, timedelta
from core import Command, IST, now, schedule, validate_plan


class PlanningTests(unittest.TestCase):
    def test_multilingual_deadline_and_schema(self):
        current = datetime(2026, 12, 31, 16, tzinfo=IST)
        x = Command(op="agent", text="నాకు రేపు పరీక్ష ఉంది. నాకు ప్లాన్ తయారు చేయి.", lang="te")
        fields = dict(
            action="schedule",
            steps=[dict(title="Read", priority=3), dict(title="Recall")],
        )
        plan = validate_plan(json.dumps(fields), x, current)
        self.assertEqual(plan.deadline.isoformat(), "2027-01-01")
        self.assertTrue(plan.urgent)
        for bad in [
            dict(action="delete"),
            dict(steps=[]),
            dict(steps=[{"title": "A", "priority": 4}, {"title": "B"}]),
            dict(deadline="2026-01-01"),
            dict(steps=[{"title": "A"}, {"title": "A"}]),
        ]:
            with self.assertRaises(ValueError):
                validate_plan(json.dumps(fields | bad), x, current)

    def test_rescheduling(self):
        old = (now() - timedelta(days=1)).isoformat()
        task = dict(
            title="Review",
            priority=2,
            minutes=35,
            done="",
            start=old,
            end=old,
            delays=1,
            urgent=False,
        )
        deadline = (now() + timedelta(days=2)).date().isoformat()
        s = dict(
            d={
                "tasks": [
                    task | dict(id="low"),
                    task | dict(id="urgent", deadline=deadline, priority=3),
                ]
            },
            x=Command(op="reschedule"),
            analysis={"minutes": 25},
        )
        s["trace"] = []
        s["d"]["tasks"].append(task | dict(id="expired", deadline=old[:10]))
        result = schedule(s)
        self.assertIn("Deadline conflicts · 1", result["trace"])
        moved = result["slots"]
        self.assertEqual([t["id"] for t in moved], ["urgent", "low"])
        self.assertEqual(moved[0]["deadline"], deadline)
        self.assertEqual(moved[0]["minutes"], 10)
        self.assertEqual(moved[0]["delays"], 2)
        self.assertLess(moved[0]["end"], moved[1]["start"])
