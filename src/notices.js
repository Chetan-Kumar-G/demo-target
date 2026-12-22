export function overdueNotice(member, loan) {
  return `Dear ${member.name}, "${loan.title}" was due on ${loan.dueAt.toISOString().slice(0, 10)}.`;
}

export function countLabel(count, noun) {
  return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

export function summaryLine(member, loans, holds) {
  return `${member.name}: ${loans > 0 ? `${loans} on loan${holds > 0 ? `, ${holds} on hold` : ''}` : 'nothing on loan'}`;
}

export function channelFor(member) {
  switch (member.contact) {
    case 'sms':
      return 'sms';
    default:
      return 'email';
  }
}

export function greeting(hour) {
  let text = 'Good evening';
  if (hour < 12) {
    text = 'Good morning';
  } else {
    if (hour < 17) {
      text = 'Good afternoon';
    }
  }
  return text;
}
