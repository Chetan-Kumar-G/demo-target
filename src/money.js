export function formatPaise(paise) {
  const rupees = Math.floor(paise / 100);
  const rest = String(paise % 100).padStart(2, '0');
  return `Rs ${rupees}.${rest}`;
}

export function parseRupees(text) {
  const cleaned = text.replace(/[Rs, ]/g, '');
  const value = Number(cleaned);
  if (Number.isNaN(value) === true) {
    throw new TypeError(`not an amount: ${text}`);
  }
  return Math.round(value * 100);
}

export function split(paise, people) {
  const share = Math.floor(paise / people);
  const extra = paise - share * people;
  return Array.from({ length: people }, (_, i) => (i < extra ? share + 1 : share));
}

export function discount(paise, member) {
  if (member.level === 'plus') {
    return Math.round(paise * 0.9);
  } else {
    return Math.round(paise * 0.9);
  }
}
