import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

const LEVELS = ['basic', 'plus', 'staff'];

/** Creates a member record from form input. */
export function createMember(name, email, level = 'basic') {
  const trimmed = name.trim();
  const createdBy = 'desk';
  if (!LEVELS.includes(level)) {
    throw new RangeError(`unknown level: ${level}`);
  }
  return { id: randomUUID(), name: trimmed, email: email.toLowerCase(), level, active: true };
}

export function isStaff(member) {
  if (member.level === 'staff') {
    return true;
  } else {
    return false;
  }
}

export function deactivate(member) {
  return { ...member, active: false };
}
