// The calendar is built from three layers (later wins):
//
// 1. `weekly`    — the default week: Booking.com on weekdays, evenings and weekends free.
// 2. agenda.json — generated from the "Life Plan" sheet (see scripts/sync_life_plan.py):
//                  Puerto Ink Academy / MyBookInk / VPP sessions, days off, public holidays.
// 3. `overrides` — quick manual fixes: one `date` or a `from`/`to` range that REPLACES
//                  the plan for those days. `items: []` means nothing scheduled.
//
// Times are local Amsterdam time, 24h "HH:MM". Commit and the site rebuilds.
import agenda from './agenda.json';

export type ActivityId = keyof typeof activities;

export const timezone = 'Europe/Amsterdam';

/** Nothing is shown before this date. */
export const calendarStart = '2026-11-16';

export const activities = {
  booking: { name: 'Booking.com', color: '#4C8DFF', tint: '#14202F' },
  puertoInk: { name: 'Puerto Ink Academy', color: '#7CF0C5', tint: '#11231F' },
  myBookInk: { name: 'MyBookInk', color: '#F5B86B', tint: '#2A2116' },
  vpp: { name: 'VPP Yachting', color: '#C9A7FF', tint: '#221C2E' },
} as const;

export interface Block {
  activity: ActivityId;
  start: string; // "09:00"
  end: string; // "17:30"
  note?: string;
}

export interface DayEntry {
  label?: string; // shown on the day, e.g. "Holiday"
  items: Block[];
}

export interface Override extends DayEntry {
  date?: string; // "2026-12-25"
  from?: string; // "2026-12-24"
  to?: string; // "2026-12-31" (inclusive)
}

const workday: Block = { activity: 'booking', start: '09:00', end: '17:30' };

export const weekly: Record<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun', Block[]> = {
  mon: [workday],
  tue: [workday],
  wed: [workday],
  thu: [workday],
  fri: [workday],
  sat: [],
  sun: [],
};

export const agendaDays = agenda as Record<string, DayEntry>;

export const overrides: Override[] = [
  // Examples:
  // { date: '2027-04-27', label: "King's Day", items: [] },
  // { from: '2027-06-01', to: '2027-06-07', label: 'Holiday', items: [] },
  // { date: '2027-01-10', items: [{ activity: 'myBookInk', start: '10:00', end: '16:00', note: 'Release day' }] },
];
