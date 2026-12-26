import os
import unittest
from unittest.mock import patch
from tempfile import TemporaryDirectory
from pathlib import Path
import deployment as d


class DeploymentTests(unittest.TestCase):
    def test_port(self):
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(d.port(), 8000)
            os.environ["PORT"] = "15001"
            self.assertEqual(d.port(), 15001)
            for bad in ("", "0", "-1", "65536", "abc"):
                os.environ["PORT"] = bad
                with self.assertRaises(RuntimeError):
                    d.port()

    def test_postgres_variants(self):
        for scheme in ("postgres", "postgresql", "postgresql+psycopg"):
            url = d.database_url(scheme + "://user:p%40ss@localhost/db?sslmode=require", True)
            self.assertEqual(url.drivername, "postgresql+psycopg")
            self.assertEqual(url.password, "p@ss")
            self.assertEqual(url.query["sslmode"], "require")

    def test_no_ephemeral_production_database(self):
        self.assertEqual(d.database_url(None, False).drivername, "sqlite")
        for raw in (None, "sqlite:///flow.db", "postgresql://host/db", "invalid"):
            with self.assertRaises(RuntimeError):
                d.database_url(raw, True)

    @patch.object(d, "HOSTED", True)
    def test_production_guards(self):
        with TemporaryDirectory() as folder, patch.object(d, "DIST", Path(folder)), patch.dict(os.environ, {}, clear=True):
            with self.assertRaisesRegex(RuntimeError, "frontend"):
                d.database()
            (Path(folder) / "index.html").touch()
            with self.assertRaisesRegex(RuntimeError, "SARVAM_API_KEY"):
                d.database()
            os.environ["SECURE_COOKIE"] = "0"
            with self.assertRaisesRegex(RuntimeError, "secure cookies"):
                d.database()
