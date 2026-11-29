import { activities, agendaDays, calendarStart, overrides, timezone, weekly, type Block } from '../data/schedule';

export { calendarStart };

const KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const;

export interface DayPlan {
  iso: string; // YYYY-MM-DD
  before?: boolean; // earlier than calendarStart
  label?: string;
  items: (Block & { name: string; color: string; tint: string })[];
}

/** Today's date (YYYY-MM-DD) and minutes since midnight, in the schedule's timezone. */
export function nowInZone(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00';
  return {
    iso: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

const toDate = (iso: string) => new Date(`${iso}T12:00:00Z`);
const toIso = (d: Date) => d.toISOString().slice(0, 10);

export function addDays(iso: string, n: number) {
  const d = toDate(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return toIso(d);
}

/** Monday of the week containing `iso`. */
export function weekStart(iso: string) {
  const dow = toDate(iso).getUTCDay(); // 0 = Sun
  return addDays(iso, dow === 0 ? -6 : 1 - dow);
}

export const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export function planFor(iso: string): DayPlan {
  const o = overrides.find((x) =>
    x.date ? x.date === iso : x.from && x.to ? iso >= x.from && iso <= x.to : false,
  );
  const a = agendaDays[iso];
  const blocks = iso < calendarStart ? [] : o ? o.items : a ? a.items : weekly[KEYS[toDate(iso).getUTCDay()]];
  return {
    iso,
    before: iso < calendarStart,
    label: o?.label ?? a?.label,
    items: [...blocks]
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
      .map((b) => ({ ...b, ...activities[b.activity] })),
  };
}

export function week(startIso: string) {
  return Array.from({ length: 7 }, (_, i) => planFor(addDays(startIso, i)));
}

export function weekdayShort(iso: string) {
  return toDate(iso).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
}

export function formatRange(startIso: string) {
  const a = toDate(startIso);
  const b = toDate(addDays(startIso, 6));
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', timeZone: 'UTC' };
  return `${a.toLocaleDateString('en-GB', opts)} – ${b.toLocaleDateString('en-GB', { ...opts, year: 'numeric' })}`;
}

/** What's happening right now, for the hero status pill. */
export function status(d = new Date()) {
  const { iso, minutes } = nowInZone(d);
  const today = planFor(iso);
  const current = today.items.find((b) => minutes >= toMinutes(b.start) && minutes < toMinutes(b.end));
  if (current) return { kind: 'now' as const, text: `now: ${current.name.toLowerCase()}`, color: current.color };
  const next = today.items.find((b) => toMinutes(b.start) > minutes);
  if (next) return { kind: 'next' as const, text: `next: ${next.name.toLowerCase()} at ${next.start}`, color: next.color };
  return { kind: 'off' as const, text: today.label ? `${today.label.toLowerCase()} — off the clock` : 'off the clock', color: '#8B93A1' };
}

export function hoursByActivity(days: DayPlan[]) {
  const totals = new Map<string, { name: string; color: string; minutes: number }>();
  for (const d of days)
    for (const b of d.items) {
      const t = totals.get(b.activity) ?? { name: b.name, color: b.color, minutes: 0 };
      t.minutes += toMinutes(b.end) - toMinutes(b.start);
      totals.set(b.activity, t);
    }
  return [...totals.values()];
}

export const legend = Object.values(activities);
