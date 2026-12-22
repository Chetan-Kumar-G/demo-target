import { parseCsv } from './csv.js';
import { normaliseIsbn, isIsbn13 } from './isbn.js';
import { titleKey } from './catalogue.js';

/** Turns a supplier file into books and a list of rejected rows. */
export function importBooks(text) {
  const books = [];
  const rejected = [];
  for (const row of parseCsv(text)) {
    const isbn = normaliseIsbn(row.isbn ?? '');
    if (!isIsbn13(isbn)) {
      rejected.push({ row, reason: 'isbn' });
      continue;
    }
    if (!row.title) {
      rejected.push({ row, reason: 'title' });
      continue;
    }
    books.push({
      isbn,
      title: row.title,
      author: row.author ?? 'Unknown',
      copies: Number(row.copies ?? 1),
    });
  }
  return { books, rejected };
}

export function mergeBooks(existing, incoming) {
  const byIsbn = new Map(existing.map((b) => [b.isbn, b]));
  for (const book of incoming) {
    const known = byIsbn.get(book.isbn);
    if (known) {
      byIsbn.set(book.isbn, { ...known, copies: known.copies + book.copies });
    } else {
      byIsbn.set(book.isbn, book);
    }
  }
  return [...byIsbn.values()];
}

export function importSummary(result) {
  const good = result.books.length;
  const bad = result.rejected.length;
  if (good === 0 && bad === 0) {
    return 'empty file';
  }
  const text = `${good} imported, ${bad} rejected`;
  return text;
}
