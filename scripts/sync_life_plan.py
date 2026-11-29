r"""Regenerate src/data/agenda.json from the "Life Plan" Google Sheet.

Usage:
  1. In Google Sheets: File → Download → Microsoft Excel (.xlsx)
  2. python3 scripts/sync_life_plan.py ~/Downloads/Life\ Plan.xlsx

Only work-related facts are written out (which project, when; days off and public
holidays as labels). Nothing else from the sheet ends up on the site.
Requires: pip install openpyxl
"""
import datetime as dt
import json
import re
import sys
from pathlib import Path

import openpyxl

CALENDAR_START = dt.date(2026, 11, 16)
# 16–29 Nov 2026: special fortnight, Puerto Ink Academy full-time instead of Booking.com.
PIA_FULLTIME = (dt.date(2026, 11, 16), dt.date(2026, 11, 29))

WORK = ("09:00", "17:30")
EVENING_SLOTS = {1: [("19:00", "22:00")], 2: [("19:00", "20:30"), ("20:30", "22:00")], 3: [("19:00", "20:00"), ("20:00", "21:00"), ("21:00", "22:00")]}
DAY_SLOTS = {1: [("11:00", "15:00")], 2: [("11:00", "14:00"), ("15:00", "18:00")], 3: [("10:00", "13:00"), ("14:00", "17:00"), ("18:00", "20:00")]}

SIDE = [
    ("puertoInk", re.compile(r"\bpia\b|puerto ink", re.I)),
    ("myBookInk", re.compile(r"mybookink", re.I)),
    ("vpp", re.compile(r"\bvpp\b", re.I)),
]


def as_date(v):
    if isinstance(v, dt.datetime):
        return v.date()
    if isinstance(v, dt.date):
        return v
    if isinstance(v, str):
        return dt.datetime.strptime(v.strip(), "%a %d %b %y").date()
    return None


def main(path):
    wb = openpyxl.load_workbook(path, data_only=True)
    cfg = list(wb["config"].iter_rows(values_only=True))
    head = [str(h).strip().lower() if h else "" for h in cfg[0]]
    col = lambda name: {as_date(r[head.index(name)]) for r in cfg[1:] if r[head.index(name)]}
    daysoff, oncall, holidays = col("daysoff"), col("oncall"), col("holidays")

    rows = list(wb["agenda_26_27"].iter_rows(values_only=True))
    header = [str(h or "") for h in rows[0]]
    text_cols = [i for i, h in enumerate(header) if h in ("Goal", "Workout") or h.startswith("Plan")]

    out = {}
    for r in rows[1:]:
        d = as_date(r[0])
        if not d or d < CALENDAR_START:
            continue
        iso = d.isoformat()
        weekend = d.weekday() >= 5

        if PIA_FULLTIME[0] <= d <= PIA_FULLTIME[1]:
            out[iso] = {"items": [] if weekend else [{"activity": "puertoInk", "start": WORK[0], "end": WORK[1]}]}
            continue

        text = " | ".join(str(r[i]) for i in text_cols if i < len(r) and r[i])
        side = [a for a, rx in SIDE if rx.search(text)]
        working = not weekend and d not in daysoff and d not in holidays

        off = daysoff | holidays
        prev_wd = d - dt.timedelta(days=d.weekday() - 4) if weekend else None
        next_wd = d + dt.timedelta(days=7 - d.weekday()) if weekend else None
        day = {"items": []}
        if weekend and prev_wd in off and next_wd in off:
            day["label"] = "Holiday"
        elif d in holidays:
            day["label"] = "Public holiday"
        elif d in daysoff:
            day["label"] = "Holiday"
        if working or (weekend and d in oncall and d not in daysoff):
            block = {"activity": "booking", "start": WORK[0], "end": WORK[1]}
            if d in oncall:
                block["note"] = "on-call"
            day["items"].append(block)
        slots = (EVENING_SLOTS if day["items"] else DAY_SLOTS).get(len(side), [])
        for a, (s, e) in zip(side, slots):
            day["items"].append({"activity": a, "start": s, "end": e})
        out[iso] = day

    dest = Path(__file__).resolve().parent.parent / "src" / "data" / "agenda.json"
    dest.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    counts = {}
    for day in out.values():
        for b in day["items"]:
            counts[b["activity"]] = counts.get(b["activity"], 0) + 1
    print(f"wrote {len(out)} days to {dest.relative_to(Path.cwd()) if dest.is_relative_to(Path.cwd()) else dest}: {counts}")


if __name__ == "__main__":
    main(sys.argv[1])
