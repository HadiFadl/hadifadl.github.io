import importlib.util
import pathlib
import unittest

spec = importlib.util.spec_from_file_location("semantic", pathlib.Path(__file__).resolve().parents[1] / "scripts" / "refresh-semantic-scholar-metrics.py")
semantic = importlib.util.module_from_spec(spec)
spec.loader.exec_module(semantic)

class SnapshotTests(unittest.TestCase):
    def fixture(self):
        return {"authorId": semantic.AUTHOR, "paperCount": 2, "citationCount": 12, "hIndex": 1,
                "papers": [{"paperId": "a", "title": "First", "externalIds": {"DOI": "10.1234/example"}, "citationCount": 12, "authors": [{"authorId": semantic.AUTHOR}, {"authorId": "one"}]},
                           {"paperId": "b", "title": "Second", "externalIds": None, "citationCount": 0, "authors": [{"authorId": semantic.AUTHOR}, {"authorId": "one"}, {"authorId": "two"}, {"authorId": None}]}]}

    def test_counts(self):
        data = semantic.snapshot(self.fixture())
        self.assertEqual(data["citations"], 12)
        self.assertEqual(data["author_api_citations"], 12)
        self.assertEqual(data["i10_index"], 1)
        self.assertEqual(data["profile_entries"], 2)
        self.assertEqual(data["works"][1]["citations"], 0)
        self.assertEqual(data["works"][0]["doi"], "10.1234/example")

    def test_citation_discrepancy_uses_complete_paper_total(self):
        data = self.fixture()
        for author_count in (8, 20):
            with self.subTest(author_count=author_count):
                data["citationCount"] = author_count
                result = semantic.snapshot(data)
                self.assertEqual(result["citations"], 12)
                self.assertEqual(result["author_api_citations"], author_count)

    def test_distinct_coauthors(self):
        self.assertEqual(semantic.snapshot(self.fixture())["coauthors"], 2)
        data = self.fixture()
        del data["papers"][0]["authors"]
        self.assertIsNone(semantic.snapshot(data)["coauthors"])

    def test_wrong_author(self):
        data = self.fixture()
        data["authorId"] = "wrong"
        with self.assertRaises(ValueError):
            semantic.snapshot(data)

    def test_partial(self):
        data = self.fixture()
        data["paperCount"] = 3
        with self.assertRaises(ValueError):
            semantic.snapshot(data)

    def test_duplicate(self):
        data = self.fixture()
        data["papers"][1]["paperId"] = "a"
        with self.assertRaises(ValueError):
            semantic.snapshot(data)

if __name__ == "__main__":
    unittest.main()
