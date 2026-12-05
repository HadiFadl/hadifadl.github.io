import pathlib
import runpy
import unittest

module = runpy.run_path(str(pathlib.Path(__file__).resolve().parents[1] / "scripts" / "refresh-orcid-peer-reviews.py"))
count_reviews = module["count_reviews"]
PATH = "/" + module["ORCID"] + "/peer-reviews"


def summary(code, visibility="public"):
    return {"put-code": code, "visibility": visibility}


def venue(*reviews):
    return {"peer-review-group": [{"peer-review-summary": r} for r in reviews]}


class CountReviews(unittest.TestCase):
    def test_multiple_venues_and_duplicate_summaries(self):
        data = {"path": PATH, "group": [
            venue([summary(1), summary(2)], [summary(3)]),
            venue([summary(4)], [summary(5, "private")], [summary(3)]),
        ]}
        self.assertEqual(count_reviews(data), 3)

    def test_empty(self):
        self.assertEqual(count_reviews({"path": PATH, "group": []}), 0)

    def test_bad_payload(self):
        for data in ({"path": PATH}, {"path": PATH, "group": [{}]},
                     {"path": "/wrong/peer-reviews", "group": []}):
            with self.assertRaises((ValueError, KeyError)):
                count_reviews(data)


if __name__ == "__main__":
    unittest.main()
