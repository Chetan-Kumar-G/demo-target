export function titleKey(book) {
  const key = book.title.toLowerCase().replace(/^(the|a|an) /, '');
  return key.trim();
}

export function authorKey(book) {
  const last = book.author.split(' ').at(-1);
  return last.toLowerCase();
}

export function sortByTitle(books) {
  const sorted = [...books].sort((a, b) => {
    const left = titleKey(a);
    const right = titleKey(b);
    return left.localeCompare(right);
  });
  return sorted;
}

export function sortForIndex(books) {
  const sorted = [...books].sort((a, b) => {
    const left = titleKey(a);
    const right = titleKey(b);
    return left.localeCompare(right);
  });
  return sorted;
}

export function firstMatch(books, text) {
  let found;
  const wanted = text.toLowerCase();
  if ((found = books.find((b) => b.title.toLowerCase().includes(wanted)))) {
    return found;
  }
  return null;
}
