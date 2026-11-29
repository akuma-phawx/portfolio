// Renders calendar markup as HTML strings. Used both at build time (so the
// page works without JavaScript) and in the browser (to show the real "today"
// and to page between weeks).
import { addDays, calendarStart, formatRange, hoursByActivity, planFor, week, weekStart, weekdayShort } from './schedule';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const fmtHours = (min: number) => `${+(min / 60).toFixed(1)}h`;

export function weekHtml(startIso: string, todayIso: string) {
  return week(startIso)
    .map((d) => {
      const isToday = d.iso === todayIso;
      const dayNum = Number(d.iso.slice(8, 10));
      const items = d.items.length
        ? d.items
            .map(
              (b) => `<li class="cal-item" style="--c:${b.color};--t:${b.tint}">
  <span class="cal-item-name">${esc(b.name)}</span>
  <span class="cal-item-time">${b.start}–${b.end}</span>${b.note ? `<span class="cal-item-note">${esc(b.note)}</span>` : ''}
</li>`,
            )
            .join('')
        : `<li class="cal-empty">${esc(d.before ? '—' : (d.label ?? 'Free'))}</li>`;
      return `<li class="cal-day${isToday ? ' is-today' : ''}${d.before ? ' is-before' : ''}"${isToday ? ' aria-current="date"' : ''}>
  <div class="cal-day-head"><span>${weekdayShort(d.iso)}</span><span>${dayNum}</span>${isToday ? '<span class="cal-today">today</span>' : ''}</div>
  ${d.label && d.items.length ? `<div class="cal-label">${esc(d.label)}</div>` : ''}
  <ul class="cal-items">${items}</ul>
</li>`;
    })
    .join('');
}

export function legendHtml(startIso: string) {
  return hoursByActivity(week(startIso))
    .map(
      (a) =>
        `<li><span class="swatch" style="background:${a.color}"></span>${esc(a.name)} <span class="cal-hours">${fmtHours(a.minutes)}</span></li>`,
    )
    .join('');
}

export function monthHtml(anchorIso: string, todayIso: string, selectedWeek: string) {
  const first = `${anchorIso.slice(0, 7)}-01`;
  const gridStart = weekStart(first);
  const month = anchorIso.slice(0, 7);
  const label = new Date(`${first}T12:00:00Z`).toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const head = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<span class="m-dow">${d}</span>`).join('');
  let cells = '';
  for (let i = 0; i < 42; i++) {
    const iso = addDays(gridStart, i);
    if (i % 7 === 0 && iso.slice(0, 7) > month) break;
    const p = planFor(iso);
    const ws = weekStart(iso);
    const before = iso < calendarStart;
    const cls = [
      'm-cell',
      before && 'is-before',
      iso.slice(0, 7) !== month && 'is-out',
      iso === todayIso && 'is-today',
      ws === selectedWeek && 'is-selected',
    ]
      .filter(Boolean)
      .join(' ');
    const dots = p.items.map((b) => `<span style="background:${b.color}"></span>`).join('');
    cells += `<button type="button" class="${cls}" data-week="${ws}"${before ? ' disabled' : ''} aria-label="Show week of ${iso}">
  <span class="m-num">${Number(iso.slice(8, 10))}</span><span class="m-dots">${dots}</span>
</button>`;
  }
  return `<div class="m-label">${label}</div><div class="m-grid">${head}${cells}</div>`;
}

export { formatRange, calendarStart };

/** First week that can be shown. */
export const firstWeek = weekStart(calendarStart);
