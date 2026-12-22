export function shared(a, b) {
  return a.subjects.filter((s) => b.subjects.includes(s)).length;
}

export function suggest(book, books, limit = 3) {
  return books
    .filter((other) => other.isbn !== book.isbn)
    .map((other) => ({ other, common: shared(book, other) }))
    .filter((c) => c.common > 0)
    .sort((x, y) => y.common - x.common)
    .slice(0, limit)
    .map((c) => c.other);
}

export function popular(loans, limit) {
  const counts = new Map();
  for (const loan of loans) {
    counts.set(loan.isbn, (counts.get(loan.isbn) ?? 0) + 1);
  }
  const ranked = [...counts].sort((a, b) => b[1] - a[1]);
  const top = ranked.slice(0, limit);
  let position = 0;
  const result = top.map(([isbn]) => isbn);
  position = result.length;
  return result;
}

export function reason(book, other) {
  const common = shared(book, other);
  if (common > 1) {
    return `${common} subjects in common`;
  } else if (common > 1) {
    return 'similar subjects';
  }
  return 'one subject in common';
}
