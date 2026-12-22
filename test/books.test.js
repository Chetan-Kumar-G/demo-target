import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as lib from '../src/index.js';

const dune = { isbn: '9780441013593', title: 'Dune', author: 'Frank Herbert', subjects: ['desert', 'politics'], copies: 2 };
const emma = { isbn: '9780141439587', title: 'Emma', author: 'Jane Austen', subjects: ['politics', 'romance'], copies: 0 };
const hobbit = { isbn: '9780261103344', title: 'The Hobbit', author: 'J R R Tolkien', subjects: ['dragons'], copies: 1 };
const books = [hobbit, emma, dune];

test('isbn', () => {
  assert.equal(lib.normaliseIsbn('0-306-40615-x'), '030640615X');
  assert.equal(lib.isIsbn13('978-0-441-01359-3'), true);
  assert.equal(lib.isIsbn13('978-0-441-01359-4'), false);
  assert.equal(lib.isIsbn13('abc'), false);
  assert.equal(lib.isIsbn10('0-306-40615-2'), true);
  assert.equal(lib.isIsbn10('0-8044-2957-X'), true);
  assert.equal(lib.isIsbn10('0-306-40615-3'), false);
  assert.equal(lib.isIsbn10('12'), false);
});

test('catalogue', () => {
  assert.equal(lib.titleKey(hobbit), 'hobbit');
  assert.equal(lib.authorKey(emma), 'austen');
  for (const sort of [lib.sortByTitle, lib.sortForIndex]) {
    assert.deepEqual(sort(books).map((b) => b.title), ['Dune', 'Emma', 'The Hobbit']);
  }
  assert.equal(books[0], hobbit);
  assert.equal(lib.firstMatch(books, 'HOB'), hobbit);
  assert.equal(lib.firstMatch(books, 'zzz'), null);
});

test('search', () => {
  assert.equal(lib.score(dune, 'dune', {}), 8);
  assert.equal(lib.score(hobbit, 'hobbit', {}), 5);
  assert.equal(lib.score(dune, 'herbert', {}), 3);
  assert.equal(lib.score(dune, 'desert', {}), 0);
  assert.equal(lib.score(dune, 'desert', { subjects: true }), 2);
  assert.equal(lib.score(dune, 'pol', { subjects: true }), 0);
  assert.equal(lib.score(dune, 'pol', { subjects: true, fuzzy: true }), 1);
  assert.equal(lib.score(dune, 'dune  frank', {}), 11);
  assert.equal(lib.score(emma, 'emma', { availableOnly: true }), 0);
  assert.deepEqual(lib.search(books, 'politics', { subjects: true }), [emma, dune]);
  assert.deepEqual(lib.search(books, 'zzz'), []);
});

test('csv and import', () => {
  assert.deepEqual(lib.parseLine('a,"b,c",d'), ['a', 'b,c', 'd']);
  assert.deepEqual(lib.parseCsv('x,y\n1,2\n'), [{ x: '1', y: '2' }]);
  assert.deepEqual(['a', 'a,b', 'a"b', 5].map(lib.toCell), ['a', '"a,b"', '"a""b"', '5']);
  assert.deepEqual(lib.safeParse('{"a":1}'), { a: 1 });
  assert.equal(lib.safeParse('{'), undefined);
  const result = lib.importBooks('isbn,title,author,copies\n9780441013593,Dune,Herbert,2\n123,Bad,X,1\n9780141439587,,Y,1');
  assert.deepEqual(result.books, [{ isbn: dune.isbn, title: 'Dune', author: 'Herbert', copies: 2 }]);
  assert.deepEqual(result.rejected.map((r) => r.reason), ['isbn', 'title']);
  assert.equal(lib.importSummary(result), '1 imported, 2 rejected');
  assert.equal(lib.importSummary({ books: [], rejected: [] }), 'empty file');
  const merged = lib.mergeBooks([dune], [{ ...dune, copies: 3 }, emma]);
  assert.deepEqual(merged.map((b) => b.copies), [5, 0]);
});

test('shelves', () => {
  assert.equal(lib.shelfCode('F', 3, 'B'), 'F-03-B');
  assert.deepEqual(lib.parseShelf('F-03-B'), { section: 'F', bay: 3, level: 'B' });
  assert.equal(lib.parseShelf('F-3-B'), null);
  assert.deepEqual(lib.makeLabel('F', 3, 'B', 'red', 4, 2, 'sans', 1), { text: 'F-03-B', colour: 'red', area: 8, font: 'sans', copies: 1 });
  assert.deepEqual(['fiction', 'reference', 'x'].map((kind) => lib.sectionFor({ kind })), ['F', 'R', 'N']);
});

test('inventory', () => {
  const stock = lib.applyDelivery({ a: 1 }, [{ isbn: 'a', copies: 2 }, { isbn: 'b', copies: 1 }]);
  assert.deepEqual(stock, { a: 3, b: 1 });
  assert.deepEqual(lib.removeCopy(stock, 'a'), { a: 2, b: 1 });
  assert.equal(lib.removeCopy(stock, 'z'), stock);
  assert.deepEqual(lib.lowStock(stock, 1), ['b']);
  assert.deepEqual(lib.reorder(stock, { a: 2, b: 4, c: 1 }), [{ isbn: 'b', copies: 3 }, { isbn: 'c', copies: 1 }]);
  assert.equal(lib.describeStock(stock), '2 titles');
});

test('reviews', () => {
  assert.deepEqual([0, 1, 5, 6, 2.5].map(lib.isValidRating), [false, true, true, false, false]);
  assert.equal(lib.averageRating([]), null);
  assert.equal(lib.averageRating([{ rating: 4 }, { rating: 5 }, { rating: 5 }]), 4.7);
  assert.equal(lib.stars(3.4), '***--');
  assert.deepEqual(['a scam', 'SPAM', 'fine', 'x'.repeat(501)].map(lib.moderate), ['rejected', 'rejected', 'accepted', 'review']);
  assert.deepEqual([4.5, 3, 1].map(lib.verdict), ['recommended', 'mixed', 'mixed']);
  assert.deepEqual([lib.excerpt('abc', 3), lib.excerpt('abc def', 4)], ['abc', 'abc...']);
});

test('suggestions', () => {
  assert.equal(lib.shared(dune, emma), 1);
  assert.deepEqual(lib.suggest(dune, books), [emma]);
  assert.deepEqual(lib.popular([{ isbn: 'a' }, { isbn: 'b' }, { isbn: 'b' }], 1), ['b']);
  assert.equal(lib.reason(dune, emma), 'one subject in common');
  assert.equal(lib.reason(dune, dune), '2 subjects in common');
});

test('tags', () => {
  assert.deepEqual(lib.uniqueTags([' Sci Fi', 'sci-fi', 'New']), ['sci-fi', 'new']);
  assert.deepEqual(['sci-fi', 'zoo', 'A', '1'].map(lib.isTag), [true, true, false, false]);
  assert.deepEqual(lib.tagCloud([{ tags: ['a', 'A'] }, { tags: ['a', 'b'] }]), { a: 2, b: 1 });
  assert.deepEqual([11, 4, 1].map(lib.tagWeight), ['large', 'medium', 'small']);
  assert.equal(lib.tagLine({ title: 'Dune', tags: ['Sci Fi'] }), 'Dune [sci-fi]');
  assert.equal(lib.tagLine({ title: 'Dune', tags: [] }), 'Dune');
});
