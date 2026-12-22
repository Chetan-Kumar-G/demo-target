import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as lib from '../src/index.js';

const plus = { id: 'm1', name: 'Asha', level: 'plus', active: true };
const staff = { ...plus, id: 'm2', name: 'Ravi', level: 'staff' };
const basic = { ...plus, id: 'm3', name: 'Mina', level: 'basic' };
const utc = (s) => new Date(`${s}T00:00:00Z`);

test('members', () => {
  const m = lib.createMember('  Asha ', 'A@X.IN');
  assert.match(m.id, /^[0-9a-f-]{36}$/);
  assert.deepEqual({ ...m, id: '' }, { id: '', name: 'Asha', email: 'a@x.in', level: 'basic', active: true });
  assert.throws(() => lib.createMember('a', 'b', 'king'), RangeError);
  assert.equal(lib.isStaff(staff), true);
  assert.equal(lib.isStaff(plus), false);
  assert.equal(lib.deactivate(plus).active, false);
});

test('loans', () => {
  assert.deepEqual(lib.dueDate(plus, utc('2026-12-01')), utc('2026-12-29'));
  assert.deepEqual(lib.dueDate({ level: 'other' }, utc('2026-12-01')), utc('2026-12-15'));
  assert.equal(lib.canBorrow(plus, [], 1), true);
  assert.equal(lib.canBorrow(plus, [1], 1), false);
  assert.equal(lib.canBorrow({ ...plus, active: false }, [], 1), false);
  const loan = { dueAt: utc('2026-12-10'), renewals: 0 };
  assert.equal(lib.loanStatus({ ...loan, returnedAt: 1 }, utc('2026-12-20')), 'returned');
  assert.equal(lib.loanStatus(loan, utc('2026-12-20')), 'overdue');
  assert.equal(lib.loanStatus(loan, utc('2026-12-05')), 'open');
  assert.deepEqual(lib.renew(loan, basic), { dueAt: utc('2026-12-24'), renewals: 1 });
  const done = { ...loan, renewals: 2 };
  assert.equal(lib.renew(done, basic), done);
});

test('fines', () => {
  assert.equal(lib.daysLate(utc('2026-12-10'), utc('2026-12-13')), 3);
  assert.equal(lib.daysLate(utc('2026-12-10'), utc('2026-12-01')), 0);
  const rates = { adult: 200, child: 100, student: 100, staff: 0, guest: 200 };
  for (const [kind, rate] of Object.entries(rates)) assert.equal(lib.fineFor(kind, 2), rate * 2);
  assert.equal(lib.capFine(900, 500), 500);
  assert.equal(lib.capFine(100, 500), 100);
  assert.equal(lib.hasUnpaid([{ paid: true }]), false);
  assert.equal(lib.hasUnpaid([{ paid: true }, { paid: false }]), true);
});

test('holds', () => {
  const day = 86_400_000;
  const queue = lib.placeHold(lib.placeHold([], 'a', 0), 'b', 5 * day);
  assert.equal(lib.placeHold(queue, 'a', 1), queue);
  assert.equal(lib.nextHold(queue).memberId, 'a');
  assert.equal(lib.nextHold([]), null);
  assert.deepEqual([lib.position(queue, 'b'), lib.position(queue, 'z')], [2, 0]);
  assert.deepEqual(lib.expire(queue, 8 * day, 7), [{ memberId: 'b', placedAt: 5 * day }]);
  assert.deepEqual([staff, plus, basic].map(lib.priority), [1, 2, 4]);
});

test('permissions', () => {
  assert.equal(lib.can(basic, 'borrow'), true);
  assert.equal(lib.can(basic, 'reserve'), false);
  assert.equal(lib.can(staff, 'fly'), false);
  assert.deepEqual(lib.actionsFor(plus), ['borrow', 'reserve']);
  assert.equal(lib.requirePermission(staff, 'catalogue'), undefined);
  assert.throws(() => lib.requirePermission(plus, 'catalogue'), /Asha may not catalogue/);
  assert.equal(lib.auditLine(plus, 'borrow', true), 'm1 borrow allowed');
  assert.equal(lib.auditLine(plus, 'borrow', false), 'm1 borrow denied');
});

test('notices', () => {
  const loan = { title: 'Emma', dueAt: utc('2026-12-10') };
  assert.equal(lib.overdueNotice(plus, loan), 'Dear Asha, "Emma" was due on 2026-12-10.');
  assert.deepEqual([lib.countLabel(1, 'book'), lib.countLabel(2, 'book')], ['1 book', '2 books']);
  assert.equal(lib.summaryLine(plus, 0, 0), 'Asha: nothing on loan');
  assert.equal(lib.summaryLine(plus, 2, 0), 'Asha: 2 on loan');
  assert.equal(lib.summaryLine(plus, 2, 1), 'Asha: 2 on loan, 1 on hold');
  assert.deepEqual([{ contact: 'sms' }, {}].map(lib.channelFor), ['sms', 'email']);
  assert.deepEqual([9, 12, 17].map(lib.greeting), ['Good morning', 'Good afternoon', 'Good evening']);
});

test('contacts', () => {
  assert.equal(lib.normalisePhone('+91 98765-43210'), '9876543210');
  assert.equal(lib.normalisePhone('123'), '123');
  assert.equal(lib.isPhone('98765 43210'), true);
  assert.equal(lib.isPhone('12345 43210'), false);
  assert.equal(lib.maskPhone('9876543210'), '******3210');
  const contacts = [{ type: 'mail', value: 'a' }, { type: 'sms', value: 'b', preferred: true }];
  assert.equal(lib.preferredContact({ contacts }), 'b');
  assert.equal(lib.preferredContact({ contacts: contacts.slice(0, 1) }), 'a');
  assert.equal(lib.preferredContact({ contacts: [] }), null);
  assert.equal(lib.sameContact(contacts[0], contacts[0]), true);
  assert.equal(lib.sameContact(contacts[0], contacts[1]), false);
});
