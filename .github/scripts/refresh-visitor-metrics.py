"""Refresh aggregate GA4 website metrics without exposing credentials or individual records."""
import datetime as dt
import json
import os
import pathlib
import sys

from google.analytics.data_v1beta import BetaAnalyticsDataClient
from google.analytics.data_v1beta.types import (
    DateRange, Dimension, Filter, FilterExpression, Metric, RunReportRequest,
)
from google.oauth2 import service_account

DEST = pathlib.Path("assets/data/visitor-stats.json")
# GA4's general availability date, not a claim about when this property began tracking.
START = "2020-10-14"

def count(value):
    n = int(value)
    if n < 0:
        raise ValueError("Negative count")
    return n

def main():
    try:
        property_id = os.environ["GA4_PROPERTY_ID"].strip()
        if not property_id.isdigit():
            raise ValueError("Expected numeric GA4 property ID")
        credentials = service_account.Credentials.from_service_account_info(
            json.loads(os.environ["GA4_CREDENTIALS"]),
            scopes=["https://www.googleapis.com/auth/analytics.readonly"],
        )
        client = BetaAnalyticsDataClient(credentials=credentials)
        prop = "properties/" + property_id
        dates = [DateRange(start_date=START, end_date="yesterday")]
        totals = client.run_report(RunReportRequest(
            property=prop, date_ranges=dates,
            metrics=[Metric(name="totalUsers"), Metric(name="screenPageViews")],
        ), timeout=40)
        # Use one date range so users are deduplicated across the reporting period.
        if len(totals.rows) != 1:
            raise ValueError("No aggregate report returned")
        visitors, views = [count(v.value) for v in totals.rows[0].metric_values]
        countries = set()
        offset = 0
        while True:
            report = client.run_report(RunReportRequest(
                property=prop, date_ranges=dates,
                dimensions=[Dimension(name="countryId")],
                metrics=[Metric(name="totalUsers")],
                dimension_filter=FilterExpression(filter=Filter(
                    field_name="countryId",
                    string_filter=Filter.StringFilter(
                        match_type=Filter.StringFilter.MatchType.FULL_REGEXP,
                        value="[A-Z]{2}", case_sensitive=True,
                    ),
                )),
                limit=1000, offset=offset,
            ), timeout=40)
            for row in report.rows:
                code = row.dimension_values[0].value
                if len(code) == 2 and code.isascii() and code.isalpha() and count(row.metric_values[0].value)>0:
                    countries.add(code)
            offset += len(report.rows)
            if offset >= report.row_count:
                break
            if not report.rows:
                raise ValueError("Incomplete country report")
        snapshot = {
            "visitors": visitors,
            "page_views": views,
            "countries": len(countries),
            "start_date": START,
            "updated_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        }
        DEST.parent.mkdir(parents=True, exist_ok=True)
        temp = DEST.with_suffix(".tmp")
        temp.write_text(json.dumps(snapshot, indent=2) + "\n", encoding="utf-8")
        temp.replace(DEST)
        print("GA4 aggregate snapshot refreshed successfully.")
        return 0
    except Exception as exc:
        # Never print exception contents, credentials, property ID or API responses.
        print(f"GA4 refresh failed ({type(exc).__name__}); previous snapshot retained.", file=sys.stderr)
        return 1

if __name__ == "__main__":
    sys.exit(main())
