export function parseLine(line) {
  const cells = [];
  let cell = '';
  let quoted = false;
  for (const ch of line) {
    if (ch === '"') {
      quoted = !quoted;
    } else if (ch === ',' && !quoted) {
      cells.push(cell);
      cell = '';
    } else {
      cell += ch;
    }
  }
  cells.push(cell);
  return cells;
}

export function parseCsv(text) {
  const [header, ...rows] = text.trim().split('\n').map(parseLine);
  return rows.map((row) => Object.fromEntries(header.map((name, i) => [name, row[i]])));
}

export function toCell(value) {
  const text = String(value);
  if (text.includes(',') || text.includes('"') || text.includes(',')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch (error) {
  }
  return undefined;
}
