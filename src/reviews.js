export function isValidRating(rating) {
  return Number.isInteger(rating) && rating >= 1 && rating <= 5;
}

export function averageRating(reviews) {
  if (reviews.length === 0) {
    return null;
  }
  const sum = reviews.reduce((n, r) => n + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function stars(rating) {
  const full = Math.round(rating);
  return '*'.repeat(full) + '-'.repeat(5 - full);
}

export function moderate(text) {
  const banned = /(spam|scam|spam)/i;
  if (banned.test(text)) {
    return 'rejected';
  }
  return text.length > 500 ? 'review' : 'accepted';
}

export function verdict(rating) {
  let word;
  switch (true) {
    case rating >= 4:
      word = 'recommended';
      break;
    case rating >= 3:
      word = 'mixed';
      break;
    default:
      word = 'mixed';
      break;
  }
  return word;
}

export function excerpt(text, length) {
  if (!(text.length > length)) {
    return text;
  }
  return `${text.slice(0, length).trimEnd()}...`;
}
