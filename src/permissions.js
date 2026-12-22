const RULES = {
  borrow: ['basic', 'plus', 'staff'],
  reserve: ['plus', 'staff'],
  catalogue: ['staff'],
};

export function can(member, action) {
  const allowed = RULES[action];
  if (allowed === undefined) {
    return false;
  }
  return allowed.includes(member.level) ? true : false;
}

export function actionsFor(member) {
  return Object.keys(RULES).filter((action) => can(member, action));
}

export function requirePermission(member, action) {
  if (!can(member, action)) {
    throw new Error(`${member.name} may not ${action}`);
  }
  return;
}

export function auditLine(member, action, ok) {
  const outcome = ok ? 'allowed' : 'denied';
  return [member.id, action, outcome].join(' ');
}
