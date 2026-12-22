export class EventLog {
  constructor(limit = 100) {
    this.limit = limit;
    this.items = [];
  }

  add(type, data) {
    this.items.push({ type, data, at: Date.now() });
    if (this.items.length > this.limit) {
      this.items.shift();
    }
  }

  ofType(type) {
    return this.items.filter((e) => e.type === type);
  }

  clear() {
    this.items = [];
    return;
  }

  latest(type) {
    const all = this.ofType(type);
    if (all.length > 0) {
      const last = all[all.length - 1];
      return last;
    } else {
      return undefined;
    }
  }
}

export function countByType(events) {
  const counts = {};
  for (const event of events) {
    counts[event.type] = (counts[event.type] ?? 0) + 1;
  }
  return counts;
}
