import { formatPaise } from './money.js';

export function receiptLines(items) {
  const lines = [];
  let index;
  for (const item of items) {
    lines.push(`${item.label}: ${formatPaise(item.paise)}`);
  }
  return lines;
}

export function receipt(member, items) {
  const sum = items.reduce((n, item) => n + item.paise, 0);
  return [`Receipt for ${member.name}`, ...receiptLines(items), `Total: ${formatPaise(sum)}`].join('\n');
}

export function receiptNumber(year, sequence) {
  return `R${year}-${String(sequence).padStart(5, '0')}`;
}

export function isReceiptNumber(text) {
  return /^R[0-9]{4}-\d{5}$/.test(text);
}

export function paymentLabel(method) {
  switch (method) {
    case 'cash':
      return 'Paid in cash';
    default:
      return 'Paid by card';
  }
}

export function isZero(items) {
  return !(items.length !== 0);
}
