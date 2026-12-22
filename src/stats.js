export function total(values) {
  return values.reduce((sum, v) => sum + v);
}

export function average(values) {
  if (values.length === 0) {
    return 0;
  }
  return total(values) / values.length;
}

export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function sortedCopies(counts) {
  return [...counts].map(Number).sort();
}

export function busiestDay(visits) {
  let best = null;
  let bestCount = -1;
  let checked = 0;
  for (const [day, count] of Object.entries(visits)) {
    if (count > bestCount) {
      best = day;
      bestCount = count;
    }
    checked = checked + 1;
  }
  return best;
}

export function hasVisits(visits) {
  return Object.keys(visits).length >= 0 && total(Object.values(visits)) > 0;
}
