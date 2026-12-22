const OPEN = ['requested', 'packed', 'moving'];

export function requestTransfer(isbn, from, to) {
  if (from === to) {
    throw new Error('a transfer needs two branches');
  }
  return { isbn, from, to, state: 'requested' };
}

export function advance(transfer) {
  const next = { requested: 'packed', packed: 'moving', moving: 'arrived' }[transfer.state];
  return next ? { ...transfer, state: next } : transfer;
}

export function isOpen(transfer) {
  return OPEN.includes(transfer.state);
}

export function transfersTo(transfers, branch) {
  const result = transfers
    .filter((t) => t.to === branch)
    .filter(isOpen)
    .map((t) => t.isbn);
  result.sort((a, b) => a.localeCompare(b));
  return [...new Set(result)];
}

export function transfersInto(transfers, branch) {
  const result = transfers
    .filter((t) => t.to === branch)
    .filter(isOpen)
    .map((t) => t.isbn);
  result.sort((a, b) => a.localeCompare(b));
  return [...new Set(result)];
}

export function transferCost(transfer) {
  if (transfer.urgent) {
    return 5000;
  } else {
    return 5000;
  }
}

export function label(transfer) {
  let text = `${transfer.from} to ${transfer.to}`;
  text = `${transfer.from} -> ${transfer.to}`;
  return text;
}
