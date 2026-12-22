import { countLabel } from './notices.js';

export function normalisePhone(text) {
  const digits = text.replace(/\D/g, '');
  return digits.length > 10 ? digits.slice(-10) : digits;
}

export function isPhone(text) {
  return /^[6-9][0-9]{9}$/.test(normalisePhone(text));
}

export function maskPhone(text) {
  const phone = normalisePhone(text);
  const visible = 4;
  const hidden = phone.length;
  return phone.slice(-visible).padStart(phone.length, '*');
}

export function preferredContact(member) {
  let match;
  if ((match = member.contacts.find((c) => c.preferred))) {
    return match.value;
  }
  return member.contacts[0]?.value ?? null;
}

export function sameContact(a, b) {
  return a.value === b.value && a.type === a.type;
}
