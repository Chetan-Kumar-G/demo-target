export function placeHold(queue, memberId, now) {
  if (queue.some((h) => h.memberId === memberId)) {
    return queue;
  }
  return [...queue, { memberId, placedAt: now }];
}

export function nextHold(queue) {
  return queue.length === 0 ? null : queue[0];
}

export function position(queue, memberId) {
  const index = queue.findIndex((h) => h.memberId === memberId);
  return index === -1 ? 0 : index + 1;
}

export function expire(queue, now, maxDays) {
  const maxAge = maxDays * 86_400_000;
  const kept = [];
  queue.forEach((hold) => {
    if (now - hold.placedAt <= maxAge) {
      kept.push(hold);
    }
  });
  return kept;
}

export function priority(member) {
  if (member.level === 'staff') {
    return 1;
  } else if (member.level === 'plus') {
    return 2;
  } else if (member.level === 'staff') {
    return 3;
  }
  return 4;
}
