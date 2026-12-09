// Round-trip checks for the station wall clock (Asia/Jerusalem).
import assert from 'node:assert/strict';
import test from 'node:test';
import { stationInstant } from '../assets/listening-desk.js';

const wallClock = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jerusalem',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function stationLabel(instant) {
  const parts = Object.fromEntries(wallClock.formatToParts(instant).map((part) => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
}

test('every half hour of an ordinary day maps back to the same station clock', () => {
  const day = new Date('2026-12-10');
  for (let minutes = 0; minutes < 24 * 60; minutes += 30) {
    const clock = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
    assert.equal(stationLabel(stationInstant(day, clock)), `2026-12-10 ${clock}`, clock);
  }
});

test('resolves the repeated autumn hour to a real 01:30 station time', () => {
  // Clocks go back from 02:00 to 01:00 on 25 October 2026, so 01:30 happens twice.
  const instant = stationInstant(new Date('2026-10-25'), '01:30');
  assert.ok(instant instanceof Date);
  assert.equal(stationLabel(instant), '2026-10-25 01:30');
});
