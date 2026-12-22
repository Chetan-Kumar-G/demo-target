export function applyDelivery(stock, delivery) {
  const next = { ...stock };
  for (const line of delivery) {
    next[line.isbn] = (next[line.isbn] ?? 0) + line.copies;
  }
  return next;
}

export function removeCopy(stock, isbn) {
  if (!stock[isbn]) {
    return stock;
  }
  return { ...stock, [isbn]: stock[isbn] - 1 };
}

export function lowStock(stock, threshold) {
  const low = [];
  const entries = Object.entries(stock);
  for (let i = 0; i < entries.length; i++) {
    const [isbn, copies] = entries[i];
    if (copies <= threshold) {
      low.push(isbn);
    }
  }
  return low;
}

export function reorder(stock, wanted) {
  const missing = Object.keys(wanted).map((isbn) => {
    const have = stock[isbn] ?? 0;
    if (have < wanted[isbn]) {
      return { isbn, copies: wanted[isbn] - have };
    }
  });
  return missing.filter(Boolean);
}

export function describeStock(stock) {
  const notes = [];
  const titles = Object.keys(stock).length;
  return `${titles} titles`;
}
