"""Calendar dates for Horizon's Beijing morning edition."""

from datetime import date, datetime, timedelta, timezone


BEIJING = timezone(timedelta(hours=8))


def edition_date(instant: datetime | None = None) -> date:
    """Use the publication calendar without changing the UTC collection window."""
    if instant is None:
        instant = datetime.now(BEIJING)
    return instant.astimezone(BEIJING).date()
