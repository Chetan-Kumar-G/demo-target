import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as lib from '../src/index.js';

const utc = (s) => new Date(`${s}T00:00:00Z`);

test('stats', () => {
  assert.equal(lib.total([1, 2, 3]), 6);
  assert.equal(lib.average([]), 0);
  assert.equal(lib.average([1, 2, 6]), 3);
  assert.equal(lib.median([3, 1, 2]), 2);
  assert.equal(lib.median([4, 1, 2, 3]), 2.5);
  assert.deepEqual(lib.sortedCopies(['3', '1', '2']), [1, 2, 3]);
  assert.equal(lib.busiestDay({ mon: 3, tue: 9, wed: 1 }), 'tue');
  assert.equal(lib.busiestDay({}), null);
  assert.equal(lib.hasVisits({ mon: 0 }), false);
  assert.equal(lib.hasVisits({ mon: 1 }), true);
});

test('money', () => {
  assert.equal(lib.formatPaise(12305), 'Rs 123.05');
  assert.equal(lib.parseRupees('Rs 1,250.50'), 125050);
  assert.throws(() => lib.parseRupees('abc'), TypeError);
  assert.deepEqual(lib.split(100, 3), [34, 33, 33]);
  assert.equal(lib.discount(1000, { level: 'plus' }), 900);
  assert.equal(lib.discount(1000, { level: 'basic' }), 900);
});

test('calendar', () => {
  assert.equal(lib.isClosed(utc('2026-08-15')), true);
  assert.equal(lib.isClosed(utc('2026-12-20')), true);
  assert.equal(lib.isClosed(utc('2026-12-21')), false);
  assert.deepEqual(lib.nextOpenDay(utc('2026-08-15')), utc('2026-08-17'));
  assert.deepEqual([0, 6, 2].map(lib.openingHours), [null, { from: 10, to: 14 }, { from: 9, to: 18 }]);
  assert.equal(lib.weekdayName(3), 'Wednesday');
  assert.equal(lib.daysBetween(utc('2026-12-01'), utc('2026-12-22')), 21);
});

test('paging', () => {
  const items = Array.from({ length: 45 }, (_, i) => i + 1);
  assert.deepEqual([lib.pageCount(45, 20), lib.pageCount(0, 20)], [3, 1]);
  assert.deepEqual(lib.page(items, 3, 20), [41, 42, 43, 44, 45]);
  assert.equal(lib.page(items, 99, 20)[0], 41);
  assert.equal(lib.page(items, 0, 20)[0], 1);
  assert.deepEqual(lib.pageLinks(1, 3), [1, 2, 3, 'next']);
  assert.deepEqual(lib.pageLinks(5, 5), ['previous', 3, 4, 5]);
  assert.equal(lib.describePage(3, 45), '41-45 of 45');
  assert.equal(lib.describePage(3, 41), '41 of 41');
  assert.equal(lib.describePage(1, 0), 'nothing to show');
});

test('config', () => {
  assert.equal(lib.loadConfig({ loanLimit: 3 }).loanLimit, 3);
  assert.equal(lib.loadConfig().pageSize, 20);
  assert.throws(() => lib.loadConfig({ loanLimit: 0 }), RangeError);
  assert.deepEqual(['true', '1', 'yes', 'no', undefined].map(lib.parseFlag), [true, true, true, false, false]);
  assert.deepEqual(lib.envConfig({ LOAN_LIMIT: '4', HOLD_DAYS: '3', PAGE_SIZE: '10' }), { loanLimit: 4, holdDays: 3, pageSize: 10 });
  assert.deepEqual(lib.envConfig({}), {});
});

test('events', () => {
  const log = new lib.EventLog(2);
  log.add('loan', 1);
  log.add('return', 2);
  log.add('loan', 3);
  assert.deepEqual(log.items.map((e) => e.data), [2, 3]);
  assert.equal(log.latest('loan').data, 3);
  assert.equal(log.latest('hold'), undefined);
  assert.deepEqual(lib.countByType(log.items), { return: 1, loan: 1 });
  assert.equal(log.clear(), undefined);
  assert.deepEqual(log.items, []);
});

test('rooms', () => {
  assert.deepEqual([lib.capacity('study'), lib.capacity('x')], [6, 0]);
  assert.deepEqual([lib.fits('study', 6), lib.fits('study', 7), lib.fits('study', 0)], [true, false, false]);
  assert.equal(lib.book('study', utc('2026-12-20'), 2), null);
  assert.equal(lib.book('study', utc('2026-12-21'), 9), null);
  const booking = lib.book('study', utc('2026-12-21'), 2);
  assert.match(booking.id, /^[0-9a-f-]{36}$/);
  assert.equal(booking.people, 2);
  const slot = (room, from, to) => ({ room, from, to });
  assert.equal(lib.overlaps(slot('a', 1, 3), slot('a', 2, 4)), true);
  assert.equal(lib.overlaps(slot('a', 1, 2), slot('a', 2, 4)), false);
  assert.equal(lib.overlaps(slot('a', 1, 3), slot('b', 2, 4)), false);
  assert.deepEqual(['reading', 'media', 'study'].map(lib.roomSize), ['large', 'medium', 'small']);
});

test('receipts', () => {
  const items = [{ label: 'Fine', paise: 500 }, { label: 'Card', paise: 1050 }];
  assert.equal(lib.receipt({ name: 'Asha' }, items), 'Receipt for Asha\nFine: Rs 5.00\nCard: Rs 10.50\nTotal: Rs 15.50');
  assert.equal(lib.receiptNumber(2026, 42), 'R2026-00042');
  assert.deepEqual(['R2026-00042', 'R26-00042', 'x'].map(lib.isReceiptNumber), [true, false, false]);
  assert.deepEqual(['cash', 'upi'].map(lib.paymentLabel), ['Paid in cash', 'Paid by card']);
  assert.deepEqual([lib.isZero([]), lib.isZero(items)], [true, false]);
});

test('transfers', () => {
  const t = lib.requestTransfer('b', 'north', 'south');
  assert.throws(() => lib.requestTransfer('b', 'north', 'north'), /two branches/);
  assert.equal(lib.advance(t).state, 'packed');
  const arrived = lib.advance(lib.advance(lib.advance(t)));
  assert.equal(arrived.state, 'arrived');
  assert.equal(lib.advance(arrived), arrived);
  const list = [t, arrived, { ...t, isbn: 'a' }, { ...t }, { ...t, to: 'east' }];
  assert.deepEqual(lib.transfersTo(list, 'south'), ['a', 'b']);
  assert.deepEqual(lib.transfersInto(list, 'south'), ['a', 'b']);
  assert.deepEqual([lib.transferCost({ urgent: true }), lib.transferCost({})], [5000, 5000]);
  assert.equal(lib.label(t), 'north -> south');
});

test('reports', () => {
  const month = { loans: 90, visits: 100, complaints: 0, resolved: 0, events: [] };
  const grades = [
    [{}, 'A'],
    [{ complaints: 2 }, 'B'],
    [{ complaints: 5, resolved: 5 }, 'B'],
    [{ complaints: 5 }, 'C'],
    [{ loans: 50 }, 'C'],
    [{ loans: 50, events: [{ visitors: 60, free: true }] }, 'B'],
    [{ loans: 50, events: [{ visitors: 60 }] }, 'C'],
    [{ loans: 50, events: [{ visitors: 300 }] }, 'B'],
    [{ loans: 10 }, 'C'],
    [{ loans: 0 }, 'C'],
    [{ visits: 0, online: true }, 'B'],
    [{ visits: 0 }, 'C'],
  ];
  for (const [change, expected] of grades) assert.equal(lib.grade({ ...month, ...change }), expected);
  assert.equal(lib.yearTotal([]), 0);
  assert.equal(lib.yearTotal([{ loans: 2 }, { loans: 3 }]), 5);
  const series = (...n) => lib.trend(n.map((loans) => ({ loans })));
  assert.deepEqual([series(1), series(1, 2), series(2, 1), series(2, 2)], ['flat', 'up', 'down', 'flat']);
  assert.deepEqual([lib.hasData([]), lib.hasData([{ loans: 1 }])], [false, true]);
});
