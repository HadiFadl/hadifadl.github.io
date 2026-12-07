import importlib.util
import pathlib
import unittest
import copy

spec = importlib.util.spec_from_file_location("scholar", pathlib.Path(__file__).resolve().parents[1] / "scripts" / "refresh-google-scholar-metrics.py")
scholar = importlib.util.module_from_spec(spec)
spec.loader.exec_module(scholar)

class SnapshotTests(unittest.TestCase):
    def fixture(self):
        return {"user_id": scholar.AUTHOR, "next_page": None, "count": 1,
                "articles": [{"citation_id": scholar.AUTHOR + ":35N4QoGY0k4C", "title": "Old title", "cited_by": 0}],
                "metrics": {"citations": {"all": 0}, "h_index": {"all": 0}, "i10_index": {"all": 0}},
                "co_authors": [{"user_id": "one"}, {"user_id": "one"}, {"user_id": scholar.AUTHOR}, {"user_id": "two"}],
                "fetched_at": "2026-12-07T22:11:49.373Z"}

    def test_zero_and_explicit_mapping(self):
        data = scholar.snapshot(self.fixture())
        self.assertEqual(data["works"][0]["citations"], 0)
        self.assertEqual(data["works"][0]["doi"], "10.2139/ssrn.7360141")

    def test_listed_coauthors(self):
        self.assertEqual(scholar.snapshot(self.fixture())["coauthors"], 2)
        data = self.fixture()
        del data["co_authors"]
        self.assertIsNone(scholar.snapshot(data)["coauthors"])

    def test_wrong_author(self):
        data = self.fixture()
        data["user_id"] = "wrong"
        with self.assertRaises(ValueError):
            scholar.snapshot(data)

    def test_partial(self):
        data = self.fixture()
        data["next_page"] = 2
        with self.assertRaises(ValueError):
            scholar.snapshot(data)

    def test_missing_count(self):
        data = self.fixture()
        data["articles"][0]["cited_by"] = None
        with self.assertRaises(ValueError):
            scholar.snapshot(data)

if __name__ == "__main__":
    unittest.main()
