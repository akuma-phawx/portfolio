// The calendar is built from this file.
//
// 1. `activities` — the things you work on (name + colour).
// 2. `weekly`     — your usual week. Times are local Amsterdam time, 24h "HH:MM".
// 3. `overrides`  — exceptions: a single `date` or a `from`/`to` range that
//                   REPLACES the usual plan for those days. Use `items: []` for a day off.
//
// Commit a change and the site rebuilds automatically.

export type ActivityId = keyof typeof activities;

export const timezone = 'Europe/Amsterdam';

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

export interface Override {
  date?: string; // "2026-12-25"
  from?: string; // "2026-12-24"
  to?: string; // "2026-12-31" (inclusive)
  label?: string; // shown on the day, e.g. "Holidays"
  items: Block[];
}

const workday: Block = { activity: 'booking', start: '09:00', end: '17:30' };

export const weekly: Record<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun', Block[]> = {
  mon: [workday, { activity: 'puertoInk', start: '19:00', end: '21:00' }],
  tue: [workday, { activity: 'myBookInk', start: '19:30', end: '22:00' }],
  wed: [workday, { activity: 'vpp', start: '20:00', end: '22:00' }],
  thu: [workday, { activity: 'puertoInk', start: '19:00', end: '21:00' }],
  fri: [workday],
  sat: [
    { activity: 'vpp', start: '10:00', end: '13:00' },
    { activity: 'myBookInk', start: '15:00', end: '18:00' },
  ],
  sun: [{ activity: 'puertoInk', start: '11:00', end: '13:00' }],
};

export const overrides: Override[] = [
  // Examples:
  // { date: '2026-12-25', label: 'Christmas', items: [] },
  // { from: '2027-01-02', to: '2027-01-09', label: 'Travelling', items: [] },
  // { date: '2026-12-12', items: [{ activity: 'myBookInk', start: '10:00', end: '16:00', note: 'Release day' }] },
];
