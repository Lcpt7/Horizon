from datetime import datetime

import pytest

from src.common.edition import edition_date


@pytest.mark.parametrize(("instant", "expected"), [
    ("2026-12-27T15:59:59Z", "2026-12-27"),
    ("2026-12-27T16:00:00Z", "2026-12-28"),
    ("2026-12-27T23:00:00Z", "2026-12-28"),
    ("2026-12-28T07:00:00+08:00", "2026-12-28"),
    ("2026-12-31T23:00:00Z", "2027-01-01"),
])
def test_beijing_edition_date(instant, expected):
    assert edition_date(datetime.fromisoformat(instant)).isoformat() == expected
