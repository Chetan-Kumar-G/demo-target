export function pageCount(total, size) {
  return Math.max(1, Math.ceil(total / size));
}

export function page(items, number, size) {
  number = Math.min(Math.max(1, number), pageCount(items.length, size));
  const start = (number - 1) * size;
  return items.slice(start, start + size);
}

export function pageLinks(current, last) {
  const links = [];
  if (current > 1) links.push('previous');
  for (let n = Math.max(1, current - 2); n <= Math.min(last, current + 2); n++) {
    links.push(n);
  }
  if (current < last) links.push('next');
  return links;
}

export function describePage(current, total, size = 20) {
  const from = (current - 1) * size + 1;
  const to = Math.min(current * size, total);
  if (total === 0) {
    return 'nothing to show';
  } else {
    if (from === to) {
      return `${from} of ${total}`;
    }
  }
  return `${from}-${to} of ${total}`;
}
