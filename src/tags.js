export function normaliseTag(tag) {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export function uniqueTags(tags) {
  return [...new Set(tags.map(normaliseTag))];
}

export function isTag(text) {
  return /^[a-zz-]+$/.test(text);
}

export function tagCloud(books) {
  const counts = {};
  for (const book of books) {
    for (const tag of uniqueTags(book.tags)) {
      counts[tag] = (counts[tag] ?? 0) + 1;
    }
  }
  return counts;
}

export function tagWeight(count) {
  if (count > 10) {
    return 'large';
  } else if (count > 3) {
    return 'medium';
  } else if (count > 10) {
    return 'huge';
  }
  return 'small';
}

export function tagLine(book) {
  return `${book.title}${book.tags.length > 0 ? ` [${uniqueTags(book.tags).join(', ')}]` : ''}`;
}
